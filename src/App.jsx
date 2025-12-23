import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import AdminDashboard from "./assets/admin/AdminDashboard.jsx";
import AdminShipments from "./assets/admin/AdminShipments.jsx";
import AdminDrivers from "./assets/admin/AdminDrivers.jsx";
import AdminCustomers from "./assets/admin/AdminCustomers.jsx";
import AdminPayments from "./assets/admin/AdminPayments.jsx";
import AdminUsers from "./assets/admin/AdminUsers.jsx";
import AdminContact from "./assets/admin/AdminContact.jsx";
import AdminLayout from "./assets/admin/AdminLayout.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* default */}
        <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />

        {/* admin group */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="shipments" element={<AdminShipments />} />

          {/* các mục còn lại để placeholder trước, làm sau từng phần */}
          <Route path="drivers" element={<AdminDrivers />} />

          <Route path="customers" element={<AdminCustomers />} />

          <Route path="payments" element={<AdminPayments />} />

          <Route path="users" element={<AdminUsers />} />

          <Route path="contact" element={<AdminContact />} />

          {/* fallback */}
          <Route
            path="*"
            element={<Navigate to="/admin/dashboard" replace />}
          />
        </Route>

        {/* global fallback */}
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
