import QuickLoginCard from "../../components/QuickLoginCard";

export default function LoginPage() {
  return (
    <div className="min-h-[calc(100vh-160px)] bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <QuickLoginCard />
      </div>
    </div>
  );
}
