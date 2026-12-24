import AuthCard from "@/components/auth/auth-card";
import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <AuthCard
      title="Create an account"
      description="Raise and track your IT issues in one place."
    >
      <RegisterForm />
    </AuthCard>
  );
}
