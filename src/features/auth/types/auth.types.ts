export interface RegistrationValues {
  name: string;
  email: string;
  jobTitle: string;
  password: string;
  confirmPassword: string;
}

export interface SignUpInput {
  email: string;
  password: string;
  name: string;
  jobTitle: string;
}

export interface SignUpPayload {
  email: string;
  password: string;
  data: {
    name: string;
    job_title?: string;
  };
}
