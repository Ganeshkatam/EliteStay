import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PaymentService } from '@/features/booking/services/payment.service';
import {
  BookingOrchestrator,
  computeCheckOutDate,
} from '@/features/booking/services/booking-orchestrator';
import { BookingRepository } from '@/features/booking/repositories/booking.repository';
import type { PaymentProvider } from '@/features/booking/providers/payment-provider';
import type {
  BookingIntent,
  StayReservation,
} from '@/features/booking/types/booking.types';

function makeReservation(
  overrides: Partial<StayReservation> = {}
): StayReservation {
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
    ...overrides,
  };
}

describe('Booking P0 Payment, Idempotency & Lock Hardening', () => {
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

  it('is idempotent when reservation is already CONFIRMED (no duplicate capture)', async () => {
    const captureMock = vi.fn();
    PaymentService.setProvider({
      authorize: vi.fn(),
      capture: captureMock,
      refund: vi.fn(),
      cancel: vi.fn(),
    });

    const confirmed = makeReservation({ status: 'CONFIRMED' });
    const result = await PaymentService.captureAndConfirm(confirmed);

    expect(result).toBe(confirmed);
    expect(captureMock).not.toHaveBeenCalled();
  });

  it('transitions to PAYMENT_FAILED and never CONFIRMED when capture returns false', async () => {
    const transitions: string[] = [];
    PaymentService.setProvider({
      authorize: vi.fn(),
      capture: vi.fn(async () => false),
      refund: vi.fn(),
      cancel: vi.fn(),
    });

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

  it('does NOT mark PAYMENT_FAILED or CONFIRMED on ambiguous capture timeout/error', async () => {
    const transitionSpy = vi.spyOn(BookingRepository, 'transitionState');
    PaymentService.setProvider({
      authorize: vi.fn(),
      capture: vi.fn(async () => {
        throw new Error('Gateway 504 timeout');
      }),
      refund: vi.fn(),
      cancel: vi.fn(),
    });

    await expect(
      PaymentService.captureAndConfirm(makeReservation())
    ).rejects.toThrow(/Gateway 504 timeout/);

    expect(transitionSpy).not.toHaveBeenCalled();
  });

  it('triggers compensating refund if DB confirmation fails after capture succeeds and handles refund failure cleanly', async () => {
    const refundMock = vi.fn(async () => false);
    PaymentService.setProvider({
      authorize: vi.fn(),
      capture: vi.fn(async () => true),
      refund: refundMock,
      cancel: vi.fn(),
    });

    vi.spyOn(BookingRepository, 'transitionState').mockRejectedValue(
      new Error('DB write conflict')
    );

    await expect(
      PaymentService.captureAndConfirm(makeReservation())
    ).rejects.toThrow(/DB write conflict/);

    expect(refundMock).toHaveBeenCalledWith('pi_123');
  });

  it('rejects cross-guest idempotency replay in BookingOrchestrator', async () => {
    vi.spyOn(BookingRepository, 'getByIdempotencyKey').mockResolvedValue(
      makeReservation({ guestId: 'other_guest' })
    );

    const intent: BookingIntent = {
      propertyId: 'prop_1',
      moveInDate: '2099-01-15',
      leaseDurationMonths: 3,
      guestsCount: 1,
      currency: 'INR',
      channel: 'web',
      idempotencyKey: 'idem_cross_user',
    };

    await expect(
      BookingOrchestrator.processIntent('authenticated_guest', intent)
    ).rejects.toThrow(/Unauthorized idempotency replay/);
  });

  it('computes UTC-safe checkout dates with month-end clamping', () => {
    expect(computeCheckOutDate('2026-01-31', 1)).toBe('2026-02-28');
    expect(computeCheckOutDate('2026-11-15', 3)).toBe('2027-02-15');
  });
});
