import AdminSidebar from "@/src/components/admin/AdminSidebar";

export default function AdminPage() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      <AdminSidebar />
      <div className="flex-1 p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome, Admin!</h1>
        <p>Select a section from the sidebar to manage products, orders, or users.</p>
      </div>
    </div>
  );
}
