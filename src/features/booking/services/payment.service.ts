import { PaymentRepository } from '../repositories/payment.repository';
import { BookingRepository } from '../repositories/booking.repository';
import { PaymentProvider } from '../providers/payment-provider';
import { MockPaymentProvider } from '../providers/mock-payment-provider';
import { StayReservation } from '../types/booking.types';
import { observeService } from '@/lib/observability/decorators/observe-service';
import {
  EventBus,
  PaymentAuthorized,
  BookingConfirmed,
  BookingCancelled,
} from '../events/event-bus';

// Inject provider (in a real DI container this would be provided)
const defaultPaymentProvider: PaymentProvider = new MockPaymentProvider();

function assertPaymentProviderReady(provider: PaymentProvider): void {
  if (
    provider instanceof MockPaymentProvider &&
    process.env.NODE_ENV === 'production' &&
    process.env.ALLOW_MOCK_PAYMENTS !== 'true'
  ) {
    throw new Error(
      'Payment provider is not configured for production execution.'
    );
  }
}

export class PaymentService {
  private static provider: PaymentProvider = defaultPaymentProvider;

  /**
   * Allows replacing the payment provider (e.g. for production adapters or tests).
   */
  static setProvider(provider: PaymentProvider): void {
    this.provider = provider;
  }

  /**
   * Authorizes payment and transitions to PAYMENT_AUTHORIZED.
   */
  static async authorizePayment(
    reservation: StayReservation
  ): Promise<StayReservation> {
    return observeService('PaymentService', 'authorizePayment', async () => {
      assertPaymentProviderReady(this.provider);

      // 1. Transition to PENDING_PAYMENT to indicate we're calling external service
      let activeReservation = await BookingRepository.transitionState(
        reservation,
        'LOCKED',
        'PENDING_PAYMENT'
      );

      try {
        // 2. Call external provider
        const intent = await this.provider.authorize(
          activeReservation.pricing.totalInitialPayment,
          activeReservation.pricing.currency,
          activeReservation.id
        );

        // 3. Update reservation with intent ID and new state
        activeReservation = await PaymentRepository.setPaymentIntent(
          activeReservation,
          intent.id,
          'PENDING_PAYMENT',
          'PAYMENT_AUTHORIZED'
        );

        EventBus.stage(
          new PaymentAuthorized(
            activeReservation.id,
            intent.id,
            activeReservation.idempotencyKey
          )
        );

        return activeReservation;
      } catch (error) {
        // Fallback state on failure
        activeReservation = await BookingRepository.transitionState(
          activeReservation,
          'PENDING_PAYMENT',
          'PAYMENT_FAILED'
        );
        throw error;
      }
    });
  }

  /**
   * Captures an authorized payment first, then confirms the booking.
   */
  static async captureAndConfirm(
    reservation: StayReservation
  ): Promise<StayReservation> {
    return observeService('PaymentService', 'captureAndConfirm', async () => {
      assertPaymentProviderReady(this.provider);

      if (!reservation.paymentIntentId) {
        throw new Error('No payment intent to capture.');
      }

      // 1. Capture payment BEFORE confirming the reservation
      let captured = false;
      try {
        captured = await this.provider.capture(reservation.paymentIntentId);
      } catch (captureError) {
        await BookingRepository.transitionState(
          reservation,
          'PAYMENT_AUTHORIZED',
          'PAYMENT_FAILED'
        ).catch(() => {});
        throw captureError;
      }

      if (!captured) {
        await BookingRepository.transitionState(
          reservation,
          'PAYMENT_AUTHORIZED',
          'PAYMENT_FAILED'
        ).catch(() => {});
        throw new Error(
          `Failed to capture payment intent ${reservation.paymentIntentId}`
        );
      }

      // 2. Transition to CONFIRMED only after capture succeeds
      let activeReservation: StayReservation;
      try {
        activeReservation = await BookingRepository.transitionState(
          reservation,
          'PAYMENT_AUTHORIZED',
          'CONFIRMED'
        );
      } catch (confirmError) {
        // Best-effort compensating refund if DB confirmation fails post-capture
        await this.provider
          .refund(reservation.paymentIntentId)
          .catch((refundErr) => {
            console.error(
              '[PaymentService] Compensation refund failed after post-capture DB error:',
              refundErr
            );
          });
        throw confirmError;
      }

      EventBus.stage(
        new BookingConfirmed(
          activeReservation.id,
          activeReservation.propertyId,
          activeReservation.guestId,
          activeReservation.pricing.snapshotJson.version,
          activeReservation.idempotencyKey
        )
      );

      return activeReservation;
    });
  }

  static async cancelPayment(
    reservation: StayReservation,
    reason: string
  ): Promise<StayReservation> {
    return observeService('PaymentService', 'cancelPayment', async () => {
      const activeReservation = await BookingRepository.transitionState(
        reservation,
        reservation.status, // We assume it's in a cancellable state, ideally we check
        'CANCELLED'
      );

      if (reservation.paymentIntentId) {
        await this.provider.cancel(reservation.paymentIntentId);
      }

      EventBus.stage(
        new BookingCancelled(
          activeReservation.id,
          reason,
          activeReservation.idempotencyKey
        )
      );

      return activeReservation;
    });
  }
}
