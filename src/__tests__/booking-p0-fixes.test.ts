import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PaymentService } from '@/features/booking/services/payment.service';
import { BookingRepository } from '@/features/booking/repositories/booking.repository';
import type { PaymentProvider } from '@/features/booking/providers/payment-provider';
import type { StayReservation } from '@/features/booking/types/booking.types';

function makeReservation(): StayReservation {
  return {
    id: 'res_1',
    propertyId: 'prop_1',
    guestId: 'guest_1',
    status: 'PAYMENT_AUTHORIZED',
    moveInDate: '2026-12-20',
    leaseDurationMonths: 3,
    guestsCount: 1,
    version: 1,
    pricing: {
      monthlyRent: 15000,
      securityDeposit: 15000,
      maintenanceFee: 1000,
      utilities: 0,
      brokerageFee: 0,
      totalInitialPayment: 31000,
      currency: 'INR',
      snapshotJson: {
        version: 1,
        pricingEngineVersion: 'v1',
        rules: {},
        discounts: [],
        taxes: [],
      },
    },
    idempotencyKey: 'idem_1',
    paymentIntentId: 'pi_123',
    createdAt: new Date('2026-12-14T00:00:00Z'),
    updatedAt: new Date('2026-12-14T00:00:00Z'),
  };
}

describe('Booking P0 Payment & Capture Ordering', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('captures payment BEFORE transitioning reservation to CONFIRMED', async () => {
    const callOrder: string[] = [];
    const mockProvider: PaymentProvider = {
      authorize: vi.fn(),
      capture: vi.fn(async () => {
        callOrder.push('capture');
        return true;
      }),
      refund: vi.fn(),
      cancel: vi.fn(),
    };
    PaymentService.setProvider(mockProvider);

    const reservation = makeReservation();
    vi.spyOn(BookingRepository, 'transitionState').mockImplementation(
      async (res, _from, to) => {
        callOrder.push(`transition:${to}`);
        return { ...res, status: to };
      }
    );

    const result = await PaymentService.captureAndConfirm(reservation);
    expect(result.status).toBe('CONFIRMED');
    expect(callOrder).toEqual(['capture', 'transition:CONFIRMED']);
  });

  it('transitions to PAYMENT_FAILED and never CONFIRMED when capture returns false', async () => {
    const transitions: string[] = [];
    const mockProvider: PaymentProvider = {
      authorize: vi.fn(),
      capture: vi.fn(async () => false),
      refund: vi.fn(),
      cancel: vi.fn(),
    };
    PaymentService.setProvider(mockProvider);

    vi.spyOn(BookingRepository, 'transitionState').mockImplementation(
      async (res, _from, to) => {
        transitions.push(to);
        return { ...res, status: to };
      }
    );

    await expect(
      PaymentService.captureAndConfirm(makeReservation())
    ).rejects.toThrow(/Failed to capture payment intent/);

    expect(transitions).toEqual(['PAYMENT_FAILED']);
    expect(transitions).not.toContain('CONFIRMED');
  });

  it('triggers compensating refund if DB confirmation fails after capture succeeds', async () => {
    const refundMock = vi.fn(async () => true);
    const mockProvider: PaymentProvider = {
      authorize: vi.fn(),
      capture: vi.fn(async () => true),
      refund: refundMock,
      cancel: vi.fn(),
    };
    PaymentService.setProvider(mockProvider);

    vi.spyOn(BookingRepository, 'transitionState').mockRejectedValue(
      new Error('DB write conflict')
    );

    await expect(
      PaymentService.captureAndConfirm(makeReservation())
    ).rejects.toThrow(/DB write conflict/);

    expect(refundMock).toHaveBeenCalledWith('pi_123');
  });
});
