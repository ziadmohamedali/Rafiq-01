import type { SignUpInput, SignUpPayload } from "../types/auth.types";

export class RegistrationRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "RegistrationRequestError";
  }
}

function getEndpointAndApiKey() {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  const supabaseApiKey =
    import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
    import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

  if (!supabaseUrl || !supabaseApiKey) {
    throw new RegistrationRequestError(
      "Registration is not configured. Please contact support.",
    );
  }

  try {
    const endpoint = new URL("/auth/v1/signup", supabaseUrl);
    if (!["http:", "https:"].includes(endpoint.protocol)) {
      throw new Error("Unsupported protocol");
    }

    return { endpoint: endpoint.toString(), supabaseApiKey };
  } catch {
    throw new RegistrationRequestError(
      "Registration is not configured. Please contact support.",
    );
  }
}

function getApiErrorMessage(status: number, responseBody: unknown): string {
  const body =
    typeof responseBody === "object" && responseBody !== null
      ? (responseBody as Record<string, unknown>)
      : undefined;
  const apiMessage =
    typeof body?.message === "string"
      ? body.message
      : typeof body?.msg === "string"
        ? body.msg
        : typeof body?.error_description === "string"
          ? body.error_description
          : typeof body?.error === "string"
            ? body.error
            : "";

  if (/already registered|already exists/i.test(apiMessage)) {
    return "An account with this email already exists. Log in or use another email.";
  }
  if (/signups? (are )?disabled|signups? not allowed/i.test(apiMessage)) {
    return "New account registration is currently unavailable. Please contact support.";
  }
  if (/password/i.test(apiMessage)) {
    return "The password was not accepted. Review the password requirements and try again.";
  }
  if (status === 429) {
    return "Too many registration attempts. Please wait a moment and try again.";
  }
  if (status >= 500) {
    return "The registration service is temporarily unavailable. Please try again later.";
  }

  return "We couldn't create your account. Check your information and try again.";
}

export function createSignUpPayload(input: SignUpInput): SignUpPayload {
  const data: SignUpPayload["data"] = { name: input.name };
  const jobTitle = input.jobTitle.trim();

  if (jobTitle) data.job_title = jobTitle;

  return {
    email: input.email,
    password: input.password,
    data,
  };
}

export async function signUp(input: SignUpInput): Promise<void> {
  const { endpoint, supabaseApiKey } = getEndpointAndApiKey();
  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: supabaseApiKey,
      },
      body: JSON.stringify(createSignUpPayload(input)),
    });
  } catch {
    throw new RegistrationRequestError(
      "We couldn't connect to the registration service. Check your connection and try again.",
    );
  }

  if (response.ok) return;

  let responseBody: unknown;
  try {
    responseBody = await response.json();
  } catch {
    responseBody = undefined;
  }

  throw new RegistrationRequestError(
    getApiErrorMessage(response.status, responseBody),
  );
}
