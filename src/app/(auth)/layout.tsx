import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/features/auth/server/auth-helpers';
import { AuthShell } from './_components/AuthShell';

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) {
    redirect('/');
  }

  return <AuthShell>{children}</AuthShell>;
}
