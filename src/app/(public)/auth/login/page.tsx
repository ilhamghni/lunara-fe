import AuthForm from "@/modules/auth/components/AuthForm";

export default function LoginPage() {
  return (
    <div className="max-w-sm mx-auto mt-20">
      <AuthForm mode="login" />
    </div>
  );
}