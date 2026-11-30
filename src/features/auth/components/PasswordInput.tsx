import type { ReactNode } from "react";
import type {
  FieldPath,
  FieldValues,
  UseFormRegisterReturn,
} from "react-hook-form";
import { authInputClassName, authLabelClassName } from "./auth.styles";

interface PasswordInputProps<TFieldName extends FieldPath<FieldValues>> {
  id: string;
  label: string;
  placeholder: string;
  registration: UseFormRegisterReturn<TFieldName>;
  showPassword: boolean;
  onToggleVisibility: () => void;
  ariaDescribedBy?: string;
  ariaInvalid?: boolean;
  error?: ReactNode;
}

function EyeIcon({ visible }: { visible: boolean }) {
  return visible ? (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M3 3l18 18M10.6 10.6a2 2 0 002.8 2.8M9.9 5.2A10.7 10.7 0 0112 5c5.2 0 8.5 4.8 9 6-.2.5-1.2 2.1-3.1 3.5M6.2 6.2C4.2 7.6 3.2 9.5 3 11c.5 1.2 3.8 6 9 6 1 0 1.9-.2 2.7-.5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.8"
      />
    </svg>
  ) : (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path
        d="M3 12s3.2-6 9-6 9 6 9 6-3.2 6-9 6-9-6-9-6z"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="2.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function PasswordInput<TFieldName extends FieldPath<FieldValues>>({
  id,
  label,
  placeholder,
  registration,
  showPassword,
  onToggleVisibility,
  ariaDescribedBy,
  ariaInvalid,
  error,
}: PasswordInputProps<TFieldName>) {
  return (
    <div className="min-w-0">
      <label className={authLabelClassName} htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          {...registration}
          aria-describedby={ariaDescribedBy}
          aria-invalid={ariaInvalid}
          autoComplete="new-password"
          className={`${authInputClassName} pr-12`}
          id={id}
          maxLength={128}
          placeholder={placeholder}
          type={showPassword ? "text" : "password"}
        />
        <button
          aria-label={showPassword ? "Hide password" : "Show password"}
          aria-pressed={showPassword}
          className="absolute inset-y-1.5 right-1.5 grid size-8 place-items-center rounded-md text-[#64748B] hover:bg-[#E6EAF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052CC]"
          onClick={onToggleVisibility}
          type="button"
        >
          <EyeIcon visible={showPassword} />
        </button>
      </div>
      {error}
    </div>
  );
}
