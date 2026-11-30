import { authFieldErrorClassName } from "./auth.styles";

interface FieldErrorProps {
  id: string;
  message?: string;
}

export function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;

  return (
    <p className={authFieldErrorClassName} id={id} role="alert">
      {message}
    </p>
  );
}
