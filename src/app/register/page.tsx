import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-semibold">Create an account</h1>
      <RegisterForm />
    </div>
  );
}
