import { AdminLayout } from "@/components/admin/admin-layout"
import { ProductsModule } from "@/components/admin/products-module"

export default function ProductsPage() {
  return (
    <AdminLayout>
      <div className="pt-12 lg:pt-0">
        <ProductsModule />
      </div>
    </AdminLayout>
  )
}
