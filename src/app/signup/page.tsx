import Link from "next/link";
import { Mic, ArrowRight, Check } from "lucide-react";

export default function SignupPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{ background: "var(--background)" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,58,237,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex flex-col items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                boxShadow: "0 0 30px rgba(124,58,237,0.3)",
              }}
            >
              <Mic className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">tiro</span>
          </Link>
        </div>

        {/* Card */}
        <div
          className="rounded-2xl p-6 border mb-4"
          style={{
            background: "rgba(15,15,26,0.8)",
            borderColor: "rgba(30,30,48,0.8)",
            backdropFilter: "blur(20px)",
          }}
        >
          <h1 className="text-white font-semibold text-lg mb-1 text-center">
            Start for free
          </h1>
          <p className="text-gray-500 text-sm text-center mb-6">
            No credit card required
          </p>

          {/* Perks */}
          <div className="space-y-2 mb-6">
            {[
              "30 minutes of transcription/month",
              "AI-powered summaries",
              "3 languages",
              "7-day note history",
            ].map((perk) => (
              <div key={perk} className="flex items-center gap-2 text-xs text-gray-400">
                <div
                  className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(124,58,237,0.2)", border: "1px solid rgba(124,58,237,0.4)" }}
                >
                  <Check className="w-2.5 h-2.5 text-purple-400" />
                </div>
                {perk}
              </div>
            ))}
          </div>

          {/* Social sign-up */}
          <div className="space-y-3 mb-6">
            <button
              className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-gray-300 border transition-all hover:bg-white/5 hover:text-white"
              style={{ borderColor: "rgba(30,30,48,0.8)" }}
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign up with Google
            </button>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(30,30,48,0.8)" }} />
            <span className="text-gray-600 text-xs">or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(30,30,48,0.8)" }} />
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-500 block mb-1.5">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none placeholder:text-gray-600"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1.5">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none placeholder:text-gray-600"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>
            <div>
              <label className="text-xs text-gray-500 block mb-1.5">Password</label>
              <input
                type="password"
                placeholder="Min 8 characters"
                className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none placeholder:text-gray-600"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
              />
            </div>
            <Link
              href="/app"
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)" }}
            >
              Create Account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <p className="text-center text-gray-600 text-xs mt-4">
            Already have an account?{" "}
            <Link href="/login" className="text-purple-400 hover:text-purple-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        <p className="text-center text-gray-700 text-xs">
          By signing up, you agree to our{" "}
          <a href="#" className="hover:text-gray-500 transition-colors">Terms</a>{" "}
          and{" "}
          <a href="#" className="hover:text-gray-500 transition-colors">Privacy Policy</a>
        </p>
      </div>
    </div>
  );
}
