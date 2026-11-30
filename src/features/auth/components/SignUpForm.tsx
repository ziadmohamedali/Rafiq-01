import { useEffect, useRef, useState } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { RegistrationValues } from "../types/auth.types";
import {
  passwordRequirementStatus,
  validateEmail,
  validateName,
  validatePassword,
} from "../validation/auth.validation";
import { RegistrationRequestError, signUp } from "../services/auth.service";
import { FieldError } from "./FieldError";
import { PasswordInput } from "./PasswordInput";
import { authInputClassName, authLabelClassName } from "./auth.styles";

export function SignUpForm() {
  const requestInFlight = useRef(false);
  const [showPassword, setShowPassword] = useState(false);
  const [requestError, setRequestError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors, isSubmitting, touchedFields },
  } = useForm<RegistrationValues>({
    defaultValues: {
      name: "",
      email: "",
      jobTitle: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
    reValidateMode: "onChange",
  });
  const password = watch("password");
  const passwordRequirements = passwordRequirementStatus(password);

  useEffect(() => {
    if (touchedFields.confirmPassword) {
      void trigger("confirmPassword");
    }
  }, [password, touchedFields.confirmPassword, trigger]);

  const onSubmit: SubmitHandler<RegistrationValues> = async (values) => {
    if (requestInFlight.current) return;

    requestInFlight.current = true;
    setRequestError("");

    try {
      await signUp({
        email: values.email,
        password: values.password,
        name: values.name,
        jobTitle: values.jobTitle,
      });
      window.location.assign("/login");
    } catch (error) {
      setRequestError(
        error instanceof RegistrationRequestError
          ? error.message
          : "We couldn't create your account. Please try again.",
      );
    } finally {
      requestInFlight.current = false;
    }
  };

  return (
    <form
      className="space-y-6 pb-4"
      noValidate
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <label className={authLabelClassName} htmlFor="signup-name">
          Name
        </label>
        <input
          {...register("name", { validate: validateName })}
          aria-describedby={
            errors.name
              ? "signup-name-hint signup-name-error"
              : "signup-name-hint"
          }
          aria-invalid={Boolean(errors.name)}
          autoComplete="name"
          className={authInputClassName}
          id="signup-name"
          maxLength={100}
          placeholder="Enter your full name"
          type="text"
        />
        <p
          className="mt-1.5 px-1 text-[11px] leading-4 text-[#64748B]"
          id="signup-name-hint"
        >
          3-50 characters, letters only.
        </p>
        <FieldError id="signup-name-error" message={errors.name?.message} />
      </div>

      <div>
        <label className={authLabelClassName} htmlFor="signup-email">
          Email
        </label>
        <input
          {...register("email", { validate: validateEmail })}
          aria-describedby={errors.email ? "signup-email-error" : undefined}
          aria-invalid={Boolean(errors.email)}
          autoComplete="email"
          className={authInputClassName}
          id="signup-email"
          placeholder="yourname@company.com"
          type="email"
        />
        <FieldError id="signup-email-error" message={errors.email?.message} />
      </div>

      <div>
        <label className={authLabelClassName} htmlFor="signup-job-title">
          JOB TITLE (OPTIONAL)
        </label>
        <input
          {...register("jobTitle")}
          autoComplete="organization-title"
          className={authInputClassName}
          id="signup-job-title"
          placeholder="e.g. Project Manager"
          type="text"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 min-[640px]:grid-cols-2">
        <PasswordInput
          ariaDescribedBy={
            errors.password
              ? "signup-password-help signup-password-error"
              : "signup-password-help"
          }
          ariaInvalid={Boolean(errors.password)}
          error={
            <FieldError
              id="signup-password-error"
              message={errors.password?.message}
            />
          }
          id="signup-password"
          label="Password"
          onToggleVisibility={() => setShowPassword((visible) => !visible)}
          placeholder="Password"
          registration={register("password", { validate: validatePassword })}
          showPassword={showPassword}
        />
        <PasswordInput
          ariaDescribedBy={
            errors.confirmPassword ? "signup-confirm-password-error" : undefined
          }
          ariaInvalid={Boolean(errors.confirmPassword)}
          error={
            <FieldError
              id="signup-confirm-password-error"
              message={errors.confirmPassword?.message}
            />
          }
          id="signup-confirm-password"
          label="Confirm Password"
          onToggleVisibility={() => setShowPassword((visible) => !visible)}
          placeholder="Repeat your password"
          registration={register("confirmPassword", {
            validate: (value, values) => {
              if (!value) return "Please confirm your password.";
              return value === values.password || "Passwords do not match.";
            },
          })}
          showPassword={showPassword}
        />
      </div>

      <ul
        aria-label="Password requirements"
        className="space-y-2 rounded-lg bg-[#E8EDFF] px-4 py-4 text-xs leading-4 text-[#4F5F7B]"
        id="signup-password-help"
      >
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid size-3 place-items-center rounded-full border text-[8px] font-bold ${
              passwordRequirements.length
                ? "border-[#4B9A7A] text-[#247761]"
                : "border-[#94A3B8]"
            }`}
          >
            {passwordRequirements.length ? "✓" : ""}
          </span>
          At least 8 characters
        </li>
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid size-3 place-items-center rounded-full border text-[8px] font-bold ${
              passwordRequirements.letterAndNumber
                ? "border-[#4B9A7A] text-[#247761]"
                : "border-[#94A3B8]"
            }`}
          >
            {passwordRequirements.letterAndNumber ? "✓" : ""}
          </span>
          One uppercase, lowercase, and digit
        </li>
        <li className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className={`grid size-3 place-items-center rounded-full border text-[8px] font-bold ${
              passwordRequirements.specialCharacter
                ? "border-[#4B9A7A] text-[#247761]"
                : "border-[#94A3B8]"
            }`}
          >
            {passwordRequirements.specialCharacter ? "✓" : ""}
          </span>
          One special character
        </li>
      </ul>

      {requestError && (
        <p
          className="rounded-lg bg-[#BA1A1A]/8 px-3 py-2 text-sm text-[#BA1A1A]"
          role="alert"
        >
          {requestError}
        </p>
      )}

      <button
        className="min-h-12 w-full rounded-lg bg-gradient-to-r from-[#003D9B] to-[#0052CC] px-4 py-3 text-base leading-6 font-bold text-white shadow-[0_1px_2px_rgba(0,0,0,0.05)] transition hover:from-[#0648AD] hover:to-[#0C56D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0052CC] disabled:cursor-wait disabled:opacity-70"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Creating account…" : "Create Account"}
      </button>
    </form>
  );
}
