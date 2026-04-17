import { AdminLayout } from "@/components/admin/admin-layout"
import { CustomersModule } from "@/components/admin/customers-module"

export default function CustomersPage() {
  return (
    <AdminLayout>
      <div className="pt-12 lg:pt-0">
        <CustomersModule />
      </div>
    </AdminLayout>
  )
}
