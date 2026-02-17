"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Shield, User, Building2, Eye, EyeOff } from "lucide-react"
import { toast } from "sonner"

export default function SignUpPage() {
  const router = useRouter()
  const supabase = createClient()
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState<"individual" | "business">("individual")
  const [showPassword, setShowPassword] = useState(false)

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    const email = formData.get("email") as string
    const password = formData.get("password") as string
    const fullName = formData.get("fullName") as string

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo:
          process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ||
          `${window.location.origin}/dashboard`,
        data: {
          full_name: fullName,
          role: role,
        },
      },
    })

    if (error) {
      toast.error(error.message)
    } else {
      router.push("/auth/sign-up-success")
    }

    setLoading(false)
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel - branding */}
      <div className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 bg-[var(--brand-hero-from)]">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Shield className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold text-white">
            LoanRisk Pro
          </span>
        </Link>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-white text-balance">
            Start making smarter lending decisions today
          </h1>
          <p className="text-lg text-white/70 text-pretty">
            Join thousands of users leveraging AI-powered risk assessment to
            predict loan defaults before they happen.
          </p>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3 text-white/80">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/30 text-xs font-medium text-primary-foreground">
                1
              </div>
              <span className="text-sm">Instant AI risk predictions</span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/30 text-xs font-medium text-primary-foreground">
                2
              </div>
              <span className="text-sm">
                Detailed credit analysis reports
              </span>
            </div>
            <div className="flex items-center gap-3 text-white/80">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/30 text-xs font-medium text-primary-foreground">
                3
              </div>
              <span className="text-sm">Track all your applications</span>
            </div>
          </div>
        </div>

        <p className="text-sm text-white/40">
          Powered by machine learning trained on real loan data.
        </p>
      </div>

      {/* Right panel - form */}
      <div className="flex flex-1 items-center justify-center p-6 lg:p-12 bg-background">
        <Card className="w-full max-w-md border-0 shadow-none lg:border lg:shadow-sm">
          <CardHeader className="space-y-1 pb-6">
            <div className="flex items-center gap-2 lg:hidden mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <Shield className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-foreground">
                LoanRisk Pro
              </span>
            </div>
            <CardTitle className="text-2xl font-bold">
              Create your account
            </CardTitle>
            <CardDescription>
              Enter your information to get started
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSignUp} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="fullName">Full Name</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  placeholder="John Doe"
                  required
                  autoComplete="name"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Min. 6 characters"
                    required
                    minLength={6}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Label>I am a...</Label>
                <RadioGroup
                  value={role}
                  onValueChange={(v) =>
                    setRole(v as "individual" | "business")
                  }
                  className="grid grid-cols-2 gap-3"
                >
                  <Label
                    htmlFor="individual"
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                      role === "individual"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem
                      value="individual"
                      id="individual"
                      className="sr-only"
                    />
                    <User className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Individual</span>
                    <span className="text-xs text-muted-foreground text-center">
                      Loan applicant
                    </span>
                  </Label>
                  <Label
                    htmlFor="business"
                    className={`flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 p-4 transition-colors ${
                      role === "business"
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <RadioGroupItem
                      value="business"
                      id="business"
                      className="sr-only"
                    />
                    <Building2 className="h-5 w-5 text-primary" />
                    <span className="text-sm font-medium">Business</span>
                    <span className="text-xs text-muted-foreground text-center">
                      Lender / Bank
                    </span>
                  </Label>
                </RadioGroup>
              </div>

              <Button
                type="submit"
                className="w-full mt-2"
                disabled={loading}
              >
                {loading ? "Creating account..." : "Create Account"}
              </Button>

              <p className="text-center text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="text-primary underline-offset-4 hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
