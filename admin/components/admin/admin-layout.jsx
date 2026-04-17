"use client"

import { Sidebar } from "./sidebar"

export function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <main className="lg:pl-60">
        <div className="p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
