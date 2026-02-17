"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import type { UserRole } from "@/lib/types"

interface Profile {
  id: string
  email: string | null
  full_name: string | null
  role: UserRole
}

interface RoleContextValue {
  role: UserRole
  userName: string
  userEmail: string
  userId: string
  profile: Profile | null
  loading: boolean
  signOut: () => Promise<void>
}

const RoleContext = createContext<RoleContextValue | null>(null)

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error("useRole must be used within a RoleProvider")
  return ctx
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const router = useRouter()
  const supabase = createClient()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadProfile() {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        setLoading(false)
        return
      }

      const { data } = await supabase
        .from("profiles")
        .select("id, email, full_name, role")
        .eq("id", user.id)
        .single()

      if (data) {
        setProfile(data as Profile)
      } else {
        // Fallback to user metadata if profile doesn't exist yet
        setProfile({
          id: user.id,
          email: user.email ?? null,
          full_name: user.user_metadata?.full_name ?? null,
          role: (user.user_metadata?.role as UserRole) ?? "individual",
        })
      }
      setLoading(false)
    }

    loadProfile()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setProfile(null)
        router.push("/auth/login")
      }
    })

    return () => subscription.unsubscribe()
  }, [supabase, router])

  async function signOut() {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <RoleContext.Provider
      value={{
        role: profile?.role ?? "individual",
        userName: profile?.full_name ?? "User",
        userEmail: profile?.email ?? "",
        userId: profile?.id ?? "",
        profile,
        loading,
        signOut,
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}
