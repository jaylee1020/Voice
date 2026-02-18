import Link from "next/link";
import Navbar from "@/components/Navbar";
import {
  Mic,
  Zap,
  Brain,
  Globe2,
  FileText,
  Shield,
  Play,
  Star,
  Check,
  ArrowRight,
  MessageSquare,
  Calendar,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Zap,
    title: "Real-Time Transcription",
    description:
      "Watch your words appear as you speak. Tiro converts speech to text instantly with industry-leading accuracy.",
    color: "#7c3aed",
  },
  {
    icon: Brain,
    title: "AI-Powered Summaries",
    description:
      "Get intelligent summaries of key points, decisions, and action items — automatically generated after every session.",
    color: "#06b6d4",
  },
  {
    icon: Globe2,
    title: "12 Languages",
    description:
      "Record and transcribe in any of 12 supported languages. Summaries can be generated in a different language.",
    color: "#10b981",
  },
  {
    icon: FileText,
    title: "Smart Templates",
    description:
      "Choose from ready-made templates for meetings, interviews, lectures, and more — or create your own custom formats.",
    color: "#f59e0b",
  },
  {
    icon: MessageSquare,
    title: "AI Memory",
    description:
      "Ask questions about past meetings, extract insights, and find action items. Tiro remembers everything.",
    color: "#a855f7",
  },
  {
    icon: Shield,
    title: "Private & Secure",
    description:
      "All recordings are end-to-end encrypted. Your conversations are yours — never shared, always protected.",
    color: "#ef4444",
  },
];

const steps = [
  {
    title: "Press Record",
    description:
      "Open Tiro and hit the record button. Works with any meeting platform, in-person conversations, or lectures.",
    icon: Mic,
  },
  {
    title: "Speak Naturally",
    description:
      "Have your conversation as usual. Tiro transcribes every word in real-time right before your eyes.",
    icon: Play,
  },
  {
    title: "Get Your Summary",
    description:
      "When done, Tiro generates a clean summary with key points, decisions, and action items ready to share.",
    icon: Sparkles,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Product Manager at Stripe",
    avatar: "SC",
    text: "Tiro completely changed how I run meetings. I'm actually present in conversations now instead of frantically taking notes. The AI summaries are incredibly accurate.",
    rating: 5,
  },
  {
    name: "Marcus Williams",
    role: "Startup Founder",
    avatar: "MW",
    text: "I use Tiro for every investor call. The real-time transcription is flawless and the templates save me hours of post-call documentation.",
    rating: 5,
  },
  {
    name: "Dr. Aiko Tanaka",
    role: "Medical Researcher",
    avatar: "AT",
    text: "As someone who interviews patients in Japanese and writes reports in English, Tiro's multilingual support is a game changer. Nothing else comes close.",
    rating: 5,
  },
];

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for trying out Tiro",
    minutes: "30 min/month",
    features: [
      "30 minutes of transcription",
      "AI summaries",
      "3 languages",
      "7-day note history",
      "2 templates",
    ],
    cta: "Get Started Free",
    href: "/app",
    gradient: false,
    popular: false,
  },
  {
    name: "Starter",
    price: "$14",
    period: "/month",
    description: "For individuals and small teams",
    minutes: "1,000 min/month",
    features: [
      "1,000 minutes/month",
      "AI summaries & memory",
      "12 languages",
      "Unlimited note history",
      "All templates",
      "Calendar integration",
      "Priority support",
    ],
    cta: "Start Free Trial",
    href: "/app",
    gradient: true,
    popular: true,
  },
  {
    name: "Business",
    price: "$32",
    period: "/month",
    description: "For teams that never stop talking",
    minutes: "Unlimited",
    features: [
      "Unlimited minutes",
      "AI summaries & memory",
      "12 languages",
      "Unlimited note history",
      "Custom templates",
      "All integrations",
      "Team collaboration",
      "Admin dashboard",
      "SSO support",
    ],
    cta: "Start Free Trial",
    href: "/app",
    gradient: false,
    popular: false,
  },
];

const languages = [
  "English",
  "Korean",
  "Japanese",
  "Chinese",
  "Spanish",
  "French",
  "German",
  "Portuguese",
  "Italian",
  "Russian",
  "Arabic",
  "Hindi",
];

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 hero-gradient" />
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-purple-500/30 bg-purple-500/10 text-purple-300">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Powered by Advanced AI</span>
          </div>

          {/* Main headline */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.05]">
            <span className="text-white">Focus on the</span>
            <br />
            <span className="gradient-text">conversation</span>
            <br />
            <span className="text-white">not note-taking</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Tiro listens and transcribes in real-time, then generates intelligent
            summaries of your meetings, interviews, and lectures — so you can stay
            fully present.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              href="/app"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                boxShadow: "0 0 40px rgba(124,58,237,0.3)",
              }}
            >
              <Mic className="w-5 h-5" />
              Start Recording Free
            </Link>
            <Link
              href="#how-it-works"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold text-gray-300 hover:text-white transition-all duration-200 border border-white/10 hover:border-white/20 hover:bg-white/5"
            >
              <Play className="w-4 h-4" />
              See How It Works
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>
              <span className="text-gray-400">4.9/5</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <span>50,000+ users</span>
            <div className="w-px h-4 bg-white/10" />
            <span>2M+ hours transcribed</span>
          </div>

          {/* App preview */}
          <div className="mt-20 relative max-w-4xl mx-auto">
            <div
              className="rounded-2xl overflow-hidden border"
              style={{
                borderColor: "rgba(30,30,48,0.8)",
                background: "rgba(15,15,26,0.8)",
                boxShadow:
                  "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(124,58,237,0.1)",
                backdropFilter: "blur(20px)",
              }}
            >
              {/* Window chrome */}
              <div
                className="flex items-center gap-2 px-4 py-3 border-b"
                style={{ borderColor: "rgba(30,30,48,0.8)" }}
              >
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                </div>
                <div
                  className="flex-1 mx-4 px-3 py-1 rounded-md text-xs text-center text-gray-500"
                  style={{ background: "rgba(255,255,255,0.05)" }}
                >
                  tiro.ooo/app
                </div>
              </div>

              {/* App UI mockup */}
              <div className="p-6 min-h-64">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Transcript column */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                        Live Transcript
                      </span>
                      <span className="ml-auto text-xs text-gray-500">02:34</span>
                    </div>
                    <div className="space-y-2 text-sm text-left">
                      {[
                        {
                          speaker: "Alex",
                          text: "So I think we should prioritize the mobile app launch for Q2.",
                          color: "#7c3aed",
                        },
                        {
                          speaker: "Jordan",
                          text: "Agreed. The iOS version is nearly ready. Android might need another sprint.",
                          color: "#06b6d4",
                        },
                        {
                          speaker: "Alex",
                          text: "Can we align with marketing on the launch campaign this week?",
                          color: "#7c3aed",
                        },
                        {
                          speaker: "Sam",
                          text: "I'll set up a call with the marketing team tomorrow at 2pm.",
                          color: "#10b981",
                        },
                      ].map((item, i) => (
                        <div key={i} className="flex gap-2.5">
                          <div
                            className="w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center text-xs font-bold text-white"
                            style={{ background: item.color }}
                          >
                            {item.speaker[0]}
                          </div>
                          <div>
                            <span
                              className="text-xs font-semibold"
                              style={{ color: item.color }}
                            >
                              {item.speaker}
                            </span>
                            <p className="text-gray-300 text-xs mt-0.5">
                              {item.text}
                            </p>
                          </div>
                        </div>
                      ))}
                      <div className="flex gap-2.5 opacity-60">
                        <div className="w-5 h-5 rounded-full flex-shrink-0 mt-0.5 flex items-center justify-center text-xs font-bold text-white bg-purple-600">
                          J
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-purple-400">
                            Jordan
                          </span>
                          <p className="text-gray-400 text-xs mt-0.5">
                            Perfect, I&apos;ll send the calendar invite
                            <span className="inline-block w-0.5 h-3 bg-purple-400 ml-0.5 animate-pulse align-middle" />
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Summary column */}
                  <div
                    className="rounded-xl p-4"
                    style={{
                      background: "rgba(124,58,237,0.08)",
                      border: "1px solid rgba(124,58,237,0.2)",
                    }}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-4 h-4 text-purple-400" />
                      <span className="text-xs text-gray-400 font-medium uppercase tracking-wider">
                        AI Summary
                      </span>
                      <span
                        className="ml-auto text-xs px-2 py-0.5 rounded-full"
                        style={{
                          background: "rgba(124,58,237,0.2)",
                          color: "#a855f7",
                        }}
                      >
                        Live
                      </span>
                    </div>
                    <div className="space-y-3 text-xs text-left">
                      <div>
                        <p className="text-gray-400 font-medium mb-1">
                          📋 Key Points
                        </p>
                        <ul className="space-y-1 text-gray-300">
                          <li className="flex gap-1.5">
                            <span className="text-purple-400 mt-0.5">•</span>
                            Mobile app launch targeted for Q2
                          </li>
                          <li className="flex gap-1.5">
                            <span className="text-purple-400 mt-0.5">•</span>
                            iOS ready, Android needs 1 more sprint
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="text-gray-400 font-medium mb-1">
                          ✅ Action Items
                        </p>
                        <ul className="space-y-1 text-gray-300">
                          <li className="flex gap-1.5">
                            <span className="text-cyan-400 mt-0.5">•</span>
                            Sam: Schedule marketing call (tomorrow 2pm)
                          </li>
                          <li className="flex gap-1.5">
                            <span className="text-cyan-400 mt-0.5">•</span>
                            Jordan: Send calendar invite
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Glow beneath */}
            <div
              className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-3/4 h-40 blur-3xl opacity-20 pointer-events-none"
              style={{
                background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
              }}
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-cyan-500/30 bg-cyan-500/10 text-cyan-300">
              <Zap className="w-3.5 h-3.5" />
              <span>Features</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Everything you need to{" "}
              <span className="gradient-text">never miss a moment</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Tiro combines real-time transcription with AI-powered intelligence to
              give you the most comprehensive meeting assistant available.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <div
                key={i}
                className="feature-card p-6 rounded-2xl border cursor-default"
                style={{
                  background: "rgba(15,15,26,0.6)",
                  borderColor: "rgba(30,30,48,0.8)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{
                    background: `${feature.color}20`,
                    border: `1px solid ${feature.color}40`,
                  }}
                >
                  <feature.icon
                    className="w-6 h-6"
                    style={{ color: feature.color }}
                  />
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-32 relative">
        <div
          className="absolute inset-0 opacity-50"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(124,58,237,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-purple-500/30 bg-purple-500/10 text-purple-300">
              <Play className="w-3.5 h-3.5" />
              <span>How It Works</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple as <span className="gradient-text">1, 2, 3</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative text-center">
                {i < steps.length - 1 && (
                  <div
                    className="hidden md:block absolute top-10 left-[60%] right-[-40%] h-px"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(124,58,237,0.5), rgba(6,182,212,0.3))",
                    }}
                  />
                )}

                <div
                  className="w-20 h-20 rounded-2xl mx-auto mb-6 flex items-center justify-center relative"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.1) 100%)",
                    border: "1px solid rgba(124,58,237,0.3)",
                  }}
                >
                  <step.icon className="w-8 h-8 text-purple-400" />
                  <div
                    className="absolute -top-3 -right-3 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                    }}
                  >
                    {i + 1}
                  </div>
                </div>
                <h3 className="text-white font-semibold text-xl mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Speak in any language
          </h2>
          <p className="text-gray-400 mb-12">
            Tiro supports 12 languages for transcription and summarization
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {languages.map((lang, i) => (
              <div
                key={i}
                className="px-5 py-2.5 rounded-full text-sm font-medium border text-gray-300"
                style={{
                  background: "rgba(15,15,26,0.6)",
                  borderColor: "rgba(30,30,48,0.8)",
                }}
              >
                {lang}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Loved by <span className="gradient-text">thousands</span>
            </h2>
            <p className="text-gray-400">
              Join 50,000+ professionals who use Tiro every day
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border"
                style={{
                  background: "rgba(15,15,26,0.6)",
                  borderColor: "rgba(30,30,48,0.8)",
                }}
              >
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                    }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">
                      {t.name}
                    </div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 relative">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(6,182,212,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-green-500/30 bg-green-500/10 text-green-300">
              <Star className="w-3.5 h-3.5" />
              <span>Pricing</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Simple, transparent pricing
            </h2>
            <p className="text-gray-400 text-lg">
              Start free, upgrade when you need more
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={i}
                className="relative p-6 rounded-2xl border"
                style={{
                  background: plan.gradient
                    ? "linear-gradient(135deg, rgba(124,58,237,0.15) 0%, rgba(6,182,212,0.1) 100%)"
                    : "rgba(15,15,26,0.6)",
                  borderColor: plan.gradient
                    ? "rgba(124,58,237,0.5)"
                    : "rgba(30,30,48,0.8)",
                  boxShadow: plan.gradient
                    ? "0 0 40px rgba(124,58,237,0.1)"
                    : "none",
                }}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white"
                    style={{
                      background:
                        "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                    }}
                  >
                    Most Popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-white font-bold text-xl mb-1">
                    {plan.name}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">{plan.description}</p>
                  <div className="flex items-end gap-1">
                    <span className="text-4xl font-bold text-white">
                      {plan.price}
                    </span>
                    <span className="text-gray-500 mb-1.5">{plan.period}</span>
                  </div>
                  <div className="mt-2">
                    <span
                      className="text-sm font-medium"
                      style={{ color: plan.gradient ? "#a855f7" : "#6b7280" }}
                    >
                      {plan.minutes}
                    </span>
                  </div>
                </div>

                <Link
                  href={plan.href}
                  className="block w-full text-center px-4 py-3 rounded-xl text-sm font-semibold mb-6 transition-all duration-200 hover:opacity-90"
                  style={
                    plan.gradient
                      ? {
                          background:
                            "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                          color: "white",
                        }
                      : {
                          background: "rgba(255,255,255,0.05)",
                          color: "white",
                          border: "1px solid rgba(255,255,255,0.1)",
                        }
                  }
                >
                  {plan.cta}
                </Link>

                <ul className="space-y-2.5">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2.5 text-sm">
                      <Check
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: plan.gradient ? "#a855f7" : "#10b981" }}
                      />
                      <span className="text-gray-400">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Works with your favorite tools
          </h2>
          <p className="text-gray-400 mb-12">
            Tiro integrates seamlessly with the apps you already use
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              "Zoom",
              "Google Meet",
              "MS Teams",
              "Slack",
              "Notion",
              "Google Calendar",
              "Salesforce",
              "HubSpot",
            ].map((app, i) => (
              <div
                key={i}
                className="px-6 py-3 rounded-xl text-sm font-medium text-gray-300 border"
                style={{
                  background: "rgba(15,15,26,0.6)",
                  borderColor: "rgba(30,30,48,0.8)",
                }}
              >
                {app}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(124,58,237,0.15) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to focus on what{" "}
            <span className="gradient-text">matters</span>?
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join thousands of professionals who use Tiro to stay present in their
            conversations. Start for free, no credit card required.
          </p>
          <Link
            href="/app"
            className="inline-flex items-center gap-2 px-10 py-5 rounded-xl text-lg font-semibold text-white transition-all duration-200 hover:scale-105 hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
              boxShadow: "0 0 60px rgba(124,58,237,0.3)",
            }}
          >
            <Mic className="w-5 h-5" />
            Start Recording for Free
            <ArrowRight className="w-5 h-5" />
          </Link>
          <p className="mt-4 text-gray-600 text-sm">
            No credit card required · 30 minutes free · Cancel anytime
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="border-t py-12"
        style={{ borderColor: "rgba(30,30,48,0.5)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)",
                  }}
                >
                  <Mic className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-white">tiro</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Focus on the conversation, not note-taking.
              </p>
            </div>

            {[
              {
                title: "Product",
                links: ["Features", "Pricing", "Templates", "Integrations"],
              },
              {
                title: "Company",
                links: ["About", "Blog", "Careers", "Press"],
              },
              {
                title: "Support",
                links: [
                  "Help Center",
                  "Privacy Policy",
                  "Terms of Service",
                  "Contact",
                ],
              },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-white font-semibold text-sm mb-4">
                  {col.title}
                </h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-500 text-sm hover:text-gray-300 transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t gap-4"
            style={{ borderColor: "rgba(30,30,48,0.5)" }}
          >
            <p className="text-gray-600 text-sm">
              © 2024 Tiro. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-gray-600" />
              <span className="text-gray-600 text-sm">
                Available on iOS, Android &amp; Windows
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
