"use client"

import { AdminLayout } from "@/components/admin/admin-layout"
import { KPICards } from "@/components/admin/kpi-cards"
import { SalesChart, CategoryChart } from "@/components/admin/charts"
import { RecentOrders } from "@/components/admin/recent-orders"
import { LowStockAlert } from "@/components/admin/low-stock-alert"

const SHOW_DASHBOARD_BLOCKS = true

export default function DashboardPage() {
  return (
    <AdminLayout>
      <div className="mb-7 pt-12 lg:pt-0">
        <h1 className="text-xl font-semibold text-foreground tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-0.5">Bienvenida de nuevo, María</p>
      </div>

      {SHOW_DASHBOARD_BLOCKS && (
        <>
          <section className="mb-6">
            <KPICards />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
            <SalesChart />
            <CategoryChart />
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <RecentOrders />
            <LowStockAlert />
          </section>
        </>
      )}

      {!SHOW_DASHBOARD_BLOCKS && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-5">
            <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h2 className="text-base font-semibold text-foreground mb-1.5">Dashboard en construcción</h2>
          <p className="text-sm text-muted-foreground max-w-sm">
            Los widgets estarán disponibles próximamente.
          </p>
        </div>
      )}
    </AdminLayout>
  )
}
