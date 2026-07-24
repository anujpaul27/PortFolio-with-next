'use client';

import Link from 'next/link';
import { FormEvent } from 'react';

export default function SignIn() {
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Placeholder sign in handler
    alert('Sign in submitted! (Setup only, no backend)');
  };

  return (
    <div className="flex-grow flex items-center justify-center bg-base-200 py-12 px-4 sm:px-6 lg:px-8 animate-fade-in">
      <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300/50">
        <form onSubmit={handleSubmit} className="card-body gap-4">
          <h2 className="card-title text-2xl font-bold text-center justify-center text-primary">
            Welcome Back
          </h2>
          <p className="text-center text-base-content/70 text-sm">
            Sign in to access your dashboard
          </p>

          <div className="form-control w-full mt-4">
            <label className="label">
              <span className="label-text font-semibold">Email Address</span>
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="input input-bordered w-full focus:input-primary transition-all"
              required
            />
          </div>

          <div className="form-control w-full">
            <label className="label">
              <span className="label-text font-semibold">Password</span>
              <a href="#" className="label-text-alt link link-hover link-primary text-xs">
                Forgot password?
              </a>
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className="input input-bordered w-full focus:input-primary transition-all"
              required
            />
          </div>

          <div className="form-control mt-6">
            <button type="submit" className="btn btn-primary w-full text-primary-content">
              Sign In
            </button>
          </div>

          <div className="divider text-xs text-base-content/50">OR</div>

          <p className="text-center text-sm text-base-content/75">
            Don't have an account?{' '}
            <Link href="/signup" className="link link-primary font-semibold">
              Sign up
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
