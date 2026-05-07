import { AdminLayout } from "@/components/admin/admin-layout"
import { CategoriesModule } from "@/components/admin/categories-module"

export default function CategoriesPage() {
  return (
    <AdminLayout>
      <div className="pt-12 lg:pt-0">
        <CategoriesModule />
      </div>
    </AdminLayout>
  )
}
