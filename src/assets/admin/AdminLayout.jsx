import { Outlet } from "react-router-dom";
import AdminSidebar from "./AdminSidebar.jsx";

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <AdminSidebar />
        <main className="min-h-screen flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
