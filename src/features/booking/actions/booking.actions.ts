'use server';

import { BookingIntent } from '../types/booking.types';
import { BookingOrchestrator } from '../services/booking-orchestrator';
import { createClient } from '@/lib/supabase/server';

export async function processBookingIntent(intent: BookingIntent) {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      success: false,
      error: 'Unauthorized: Please log in to book a property.',
    };
  }

  try {
    const result = await BookingOrchestrator.processIntent(user.id, intent);
    const type =
      'leaseDurationMonths' in result && !('status' in result)
        ? 'UNKNOWN'
        : 'paymentIntentId' in result
          ? 'RESERVATION'
          : 'APPLICATION';
    return { success: true, id: result.id, type };
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : 'Booking failed. Please try again.';
    return {
      success: false,
      error: message,
    };
  }
}
