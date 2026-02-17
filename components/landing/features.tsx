import {
  BarChart3,
  Brain,
  FileSearch,
  Gauge,
  ShieldCheck,
  Zap,
} from "lucide-react"

const features = [
  {
    icon: Brain,
    title: "XGBoost ML Engine",
    description:
      "Our model is trained on 300,000+ historical loan records with 98.2% accuracy. It evaluates 15+ risk factors in real-time.",
  },
  {
    icon: Gauge,
    title: "Instant Risk Scoring",
    description:
      "Get a comprehensive risk score within seconds. Visual gauges and color-coded indicators make results immediately actionable.",
  },
  {
    icon: BarChart3,
    title: "Financial Ratio Analysis",
    description:
      "Automatic calculation of credit-to-income, annuity-to-income, and employment stability ratios with industry benchmarks.",
  },
  {
    icon: FileSearch,
    title: "Credit Source Integration",
    description:
      "Aggregate scores from multiple external credit sources displayed in radar charts for comprehensive borrower assessment.",
  },
  {
    icon: ShieldCheck,
    title: "For Applicants",
    description:
      "Understand your risk profile before applying. Get personalized insights and recommendations to improve your creditworthiness.",
  },
  {
    icon: Zap,
    title: "For Lenders",
    description:
      "Streamline underwriting with automated risk assessment. Review applications faster with data-driven confidence.",
  },
]

export function Features() {
  return (
    <section id="features" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-wider text-primary">
            Features
          </p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Everything you need for smarter lending
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            From individual applicants checking their risk profiles to lenders
            processing thousands of applications, our platform delivers precision
            at every scale.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-card-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
