'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signup } from '@/features/auth/actions/auth-actions';
import {
  signupSchema,
  SignupInput,
} from '@/features/auth/schemas/auth-schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowRight, User, Mail, Lock, Eye, EyeOff, Check } from 'lucide-react';
import { OAuthButton } from '@/features/auth/components/OAuthButton';
import { OAuthDivider } from '@/features/auth/components/OAuthDivider';

function SignupForm() {
  const searchParams = useSearchParams();
  const errorParam = searchParams.get('error');
  const reason = searchParams.get('reason');
  const returnTo = searchParams.get('returnTo');
  const nextParams = searchParams.get('next');
  const nextDestination = returnTo || nextParams || '/';

  const [passwordValue, setPasswordValue] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(errorParam);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
  });

  const hasMinLength = passwordValue.length >= 8;
  const hasLetterAndNumber =
    /[A-Za-z]/.test(passwordValue) && /\d/.test(passwordValue);

  let headline = 'Create an account';
  let subheadline = 'Join EliteStay and start your stay journey.';

  if (reason === 'booking') {
    headline = 'Create an account to book';
    subheadline = 'Your stay dates and property selection are ready.';
  } else if (reason === 'host') {
    headline = 'Become an EliteStay Host';
    subheadline = 'Set up your account to list your property.';
  } else if (reason === 'wishlist') {
    headline = 'Save your favorite homes';
    subheadline = 'Create an account to build your personal wishlist.';
  }

  const onSubmit = async (data: SignupInput) => {
    setIsLoading(true);
    setServerError(null);

    const result = await signup(data);
    if (result?.error) {
      setServerError(result.error.message);
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2 text-center lg:text-left">
        <div className="inline-flex items-center rounded-full bg-violet-100/90 px-3 py-1 text-xs font-semibold text-violet-700">
          Create account
        </div>
        <h1 className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-950 leading-tight">
          {headline}
        </h1>
        <p className="text-sm text-slate-500">{subheadline}</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {serverError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
            {serverError}
          </div>
        )}

        <div className="space-y-1.5">
          <label
            htmlFor="full_name"
            className="block text-sm font-medium text-slate-700"
          >
            Full name
          </label>
          <div className="relative">
            <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="full_name"
              type="text"
              placeholder="Your full name"
              autoComplete="name"
              {...register('full_name')}
              className="h-11 rounded-xl border-slate-200 bg-white pl-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/20"
            />
          </div>
          {errors.full_name && (
            <p className="text-xs font-medium text-red-600">
              {errors.full_name.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-700"
          >
            Email
          </label>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              {...register('email')}
              className="h-11 rounded-xl border-slate-200 bg-white pl-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/20"
            />
          </div>
          {errors.email && (
            <p className="text-xs font-medium text-red-600">
              {errors.email.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="password"
            className="block text-sm font-medium text-slate-700"
          >
            Password
          </label>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="new-password"
              {...register('password', {
                onChange: (e) => setPasswordValue(e.target.value),
              })}
              className="h-11 rounded-xl border-slate-200 bg-white pl-10 pr-10 text-slate-900 placeholder:text-slate-400 focus-visible:border-violet-500 focus-visible:ring-violet-500/20"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs font-medium text-red-600">
              {errors.password.message}
            </p>
          )}

          {/* Live password requirements */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 rounded-xl bg-violet-50/90 px-3.5 py-2">
            <div className="flex items-center gap-1.5 text-xs">
              <Check
                className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                  hasMinLength ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <span
                className={
                  hasMinLength ? 'text-slate-800 font-medium' : 'text-slate-500'
                }
              >
                At least 8 characters
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <Check
                className={`h-3.5 w-3.5 shrink-0 transition-colors ${
                  hasLetterAndNumber ? 'text-emerald-600' : 'text-slate-400'
                }`}
              />
              <span
                className={
                  hasLetterAndNumber
                    ? 'text-slate-800 font-medium'
                    : 'text-slate-500'
                }
              >
                One letter and one number
              </span>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="h-11 w-full rounded-full bg-gradient-to-r from-violet-600 to-purple-600 text-sm font-semibold text-white shadow-md shadow-violet-600/20 hover:from-violet-700 hover:to-purple-700 focus-visible:ring-violet-500 transition-all"
        >
          {isLoading ? (
            'Creating account...'
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <span>Create account</span>
              <ArrowRight className="h-4 w-4" />
            </span>
          )}
        </Button>
      </form>

      <OAuthDivider text="or continue with" />

      <OAuthButton
        provider="google"
        next={nextDestination}
        className="h-11 w-full rounded-xl border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
      />

      <p className="text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link
          href={
            returnTo
              ? `/login?returnTo=${encodeURIComponent(returnTo)}`
              : nextParams
                ? `/login?next=${encodeURIComponent(nextParams)}`
                : '/login'
          }
          className="font-semibold text-violet-600 hover:text-violet-700 transition-colors"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}

export default function SignupPage() {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-12">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-violet-600 border-t-transparent" />
        </div>
      }
    >
      <SignupForm />
    </Suspense>
  );
}
