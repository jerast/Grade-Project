import { AdminLayout } from "@/components/admin/admin-layout"
import { DiscountsModule } from "@/components/admin/discounts-module"

export default function DiscountsPage() {
  return (
    <AdminLayout>
      <div className="pt-12 lg:pt-0">
        <DiscountsModule />
      </div>
    </AdminLayout>
  )
}
