import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, BarChart3, Shield, TrendingUp } from "lucide-react"

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[oklch(0.17_0.025_260)] pt-32 pb-20 md:pt-40 md:pb-28">
      {/* Subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-white/70 backdrop-blur-sm">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: "hsl(152,82%,46%)" }}
            />
            ML-Powered Risk Assessment
          </div>

          {/* Headline */}
          <h1 className="max-w-4xl text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Predict Loan Defaults
            <br />
            <span className="text-[oklch(0.72_0.18_250)]">Before They Happen</span>
          </h1>

          {/* Subtext */}
          <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/60 md:text-xl">
            Advanced XGBoost machine learning models analyze credit data in real-time,
            giving you instant risk assessments and actionable insights for every loan
            application.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              size="lg"
              asChild
              className="h-12 px-8 text-base"
            >
              <Link href="/auth/sign-up">
                Start Free Assessment
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              asChild
              className="h-12 border-white/20 bg-white/5 px-8 text-base text-white hover:bg-white/10 hover:text-white"
            >
              <Link href="#features">See How It Works</Link>
            </Button>
          </div>

          {/* Stats row */}
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-10 md:gap-16">
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white md:text-3xl">
                98.2%
              </span>
              <span className="text-xs text-white/50 md:text-sm">
                Model Accuracy
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white md:text-3xl">
                {"<"}2s
              </span>
              <span className="text-xs text-white/50 md:text-sm">
                Prediction Time
              </span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-2xl font-bold text-white md:text-3xl">
                500+
              </span>
              <span className="text-xs text-white/50 md:text-sm">
                Lenders Trust Us
              </span>
            </div>
          </div>

          {/* Dashboard preview cards */}
          <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-4">
            <PreviewCard
              icon={<Shield className="h-5 w-5" style={{ color: "hsl(152,82%,46%)" }} />}
              label="Low Risk"
              value="22%"
              sublabel="Consumer Loan"
            />
            <PreviewCard
              icon={<BarChart3 className="h-5 w-5" style={{ color: "hsl(38,92%,60%)" }} />}
              label="Medium Risk"
              value="48%"
              sublabel="Cash Loan"
            />
            <PreviewCard
              icon={<TrendingUp className="h-5 w-5" style={{ color: "hsl(0,84%,60%)" }} />}
              label="High Risk"
              value="78%"
              sublabel="Mortgage"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function PreviewCard({
  icon,
  label,
  value,
  sublabel,
}: {
  icon: React.ReactNode
  label: string
  value: string
  sublabel: string
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-sm">
      <div className="flex items-center gap-2">
        {icon}
        <span className="text-xs font-medium text-white/70">{label}</span>
      </div>
      <p className="mt-2 text-2xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs text-white/40">{sublabel}</p>
    </div>
  )
}
