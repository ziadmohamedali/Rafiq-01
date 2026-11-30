import type { ReactNode } from "react";
import { AuthHeader } from "./AuthHeader";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: ReactNode;
}

export function AuthLayout({ title, subtitle, children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <AuthHeader />
      <main className="flex min-h-[calc(100vh-4rem)] items-start justify-center px-4 pt-4 pb-8 sm:min-h-[calc(100vh-5rem)] sm:px-6 sm:pb-10 lg:pb-12">
        <section
          aria-labelledby="auth-heading"
          className="w-full max-w-[576px] rounded-lg bg-[#FAFAFA] px-6 py-6 shadow-[0_24px_48px_rgba(4,27,60,0.06)] sm:px-12 sm:py-12"
        >
          <header className="mb-10 text-center">
            <h1
              className="text-2xl leading-8 font-semibold tracking-[-0.4px] text-[#001848] sm:text-[30px] sm:leading-9"
              id="auth-heading"
            >
              {title}
            </h1>
            <p className="mt-2 text-sm leading-5 text-[#4F5F7B]">{subtitle}</p>
          </header>
          {children}
        </section>
      </main>
    </div>
  );
}
