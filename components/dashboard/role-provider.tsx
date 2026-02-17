"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import type { UserRole } from "@/lib/types"
import { mockUser } from "@/lib/mock-data"

interface RoleContextValue {
  role: UserRole
  setRole: (role: UserRole) => void
  userName: string
}

const RoleContext = createContext<RoleContextValue | null>(null)

export function useRole() {
  const ctx = useContext(RoleContext)
  if (!ctx) throw new Error("useRole must be used within a RoleProvider")
  return ctx
}

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>("individual")

  return (
    <RoleContext.Provider
      value={{
        role,
        setRole,
        userName: mockUser.name,
      }}
    >
      {children}
    </RoleContext.Provider>
  )
}
