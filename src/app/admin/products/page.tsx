import AdminSidebar from "@/src/components/admin/AdminSidebar";
import ProductTable from "@/src/components/admin/ProductTable";

export default function AdminProductsPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 p-6">
        <ProductTable />
      </div>
    </div>
  );
}
