import { ReactNode } from 'react';
import { requireAdmin } from '@/features/auth/server/auth-helpers';

export const dynamic = 'force-dynamic';

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();
  return <>{children}</>;
}
