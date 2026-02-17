import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Shield, AlertTriangle } from "lucide-react"

export default function AuthErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-6 bg-background">
      <Card className="w-full max-w-md text-center">
        <CardHeader className="space-y-4 pb-4">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <AlertTriangle className="h-8 w-8 text-destructive" />
          </div>
          <CardTitle className="text-2xl font-bold">
            Authentication Error
          </CardTitle>
          <CardDescription className="text-base">
            Something went wrong during authentication. The link may have
            expired or already been used. Please try again.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Button asChild>
            <Link href="/auth/login">Try Signing In Again</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/auth/sign-up">Create New Account</Link>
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
