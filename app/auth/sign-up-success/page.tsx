import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Shield, Mail } from "lucide-react"

export default function SignUpSuccessPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-background">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-4 pb-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Check your email
          </CardTitle>
          <CardDescription className="text-base">
            We sent you a confirmation link. Please check your email and click
            the link to verify your account before signing in.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild>
            <Link href="/auth/login">Go to Sign In</Link>
          </Button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 justify-center text-sm text-muted-foreground hover:text-foreground"
          >
            <Shield className="h-4 w-4" />
            Back to LoanRisk Pro
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
