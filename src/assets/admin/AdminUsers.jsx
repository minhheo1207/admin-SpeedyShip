import { useMemo, useState } from "react";

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-3xl -translate-x-1/2 -translate-y-1/2">
        <div className="rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h3 className="text-base font-extrabold text-slate-900">{title}</h3>
            <button
              onClick={onClose}
              className="rounded-xl bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-200"
            >
              Đóng
            </button>
          </div>
          <div className="p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

const roleMeta = (r) => {
  switch (r) {
    case "admin":
      return {
        label: "Admin",
        cls: "bg-violet-50 text-violet-700 ring-violet-200",
      };
    case "dispatcher":
      return {
        label: "Dispatcher",
        cls: "bg-indigo-50 text-indigo-700 ring-indigo-200",
      };
    case "driver":
      return {
        label: "Driver",
        cls: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      };
    default:
      return {
        label: "Customer",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
  }
};

const MOCK = [
  {
    id: 1,
    username: "admin",
    fullName: "System Admin",
    email: "admin@speedyship.com",
    role: "admin",
    status: "active",
    updatedAt: "2025-12-19T08:00:00",
  },
  {
    id: 2,
    username: "dispatcher01",
    fullName: "Điều phối 01",
    email: "dispatch01@speedyship.com",
    role: "dispatcher",
    status: "active",
    updatedAt: "2025-12-19T09:10:00",
  },
  {
    id: 3,
    username: "driver01",
    fullName: "Tài xế 01",
    email: "driver01@speedyship.com",
    role: "driver",
    status: "locked",
    updatedAt: "2025-12-18T16:10:00",
  },
];

export default function AdminUsers() {
  const [rows, setRows] = useState(MOCK);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("all");
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({
    username: "",
    fullName: "",
    email: "",
    role: "customer",
    status: "active",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const okRole = role === "all" ? true : r.role === role;
      const okQuery = q
        ? `${r.username} ${r.fullName} ${r.email}`.toLowerCase().includes(q)
        : true;
      return okRole && okQuery;
    });
  }, [rows, query, role]);

  const openCreate = () => {
    setEdit({ id: null });
    setForm({
      username: "",
      fullName: "",
      email: "",
      role: "customer",
      status: "active",
    });
  };
  const openEdit = (r) => {
    setEdit(r);
    setForm({
      username: r.username,
      fullName: r.fullName,
      email: r.email,
      role: r.role,
      status: r.status,
    });
  };

  const save = () => {
    if (!edit) return;
    const now = new Date().toISOString();
    if (!edit.id) {
      const nextId = Math.max(0, ...rows.map((x) => x.id)) + 1;
      setRows((p) => [{ id: nextId, ...form, updatedAt: now }, ...p]);
    } else {
      setRows((p) =>
        p.map((x) => (x.id === edit.id ? { ...x, ...form, updatedAt: now } : x))
      );
      setSelected((p) =>
        p?.id === edit.id ? { ...p, ...form, updatedAt: now } : p
      );
    }
    setEdit(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            🧑‍💼 Quản lý người dùng
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Quản lý account: role, trạng thái, thêm/sửa/xóa.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
        >
          + Thêm người dùng
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <div className="text-xs font-bold text-slate-500">Tìm kiếm</div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="username, họ tên, email..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="sm:w-56">
              <div className="text-xs font-bold text-slate-500">Role</div>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              >
                <option value="all">Tất cả</option>
                <option value="admin">Admin</option>
                <option value="dispatcher">Dispatcher</option>
                <option value="driver">Driver</option>
                <option value="customer">Customer</option>
              </select>
            </div>
          </div>
          <div className="text-xs font-semibold text-slate-500">
            {filtered.length} bản ghi
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-3 pr-3">Username</th>
                <th className="py-3 pr-3">Họ tên</th>
                <th className="py-3 pr-3">Email</th>
                <th className="py-3 pr-3">Role</th>
                <th className="py-3 pr-3">Trạng thái</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const rm = roleMeta(r.role);
                const st =
                  r.status === "locked"
                    ? "bg-rose-50 text-rose-700 ring-rose-200"
                    : "bg-emerald-50 text-emerald-700 ring-emerald-200";
                return (
                  <tr
                    key={r.id}
                    className="group border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="py-3 pr-3 font-extrabold text-slate-900">
                      {r.username}
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{r.fullName}</td>
                    <td className="py-3 pr-3 text-slate-700">{r.email}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${rm.cls}`}
                      >
                        {rm.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${st}`}
                      >
                        {r.status === "locked" ? "Bị khóa" : "Hoạt động"}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => setSelected(r)}
                          className="rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-100"
                        >
                          Xem
                        </button>
                        <button
                          onClick={() => openEdit(r)}
                          className="rounded-xl bg-slate-900 px-3 py-2 text-xs font-extrabold text-white transition hover:bg-slate-800"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => setConfirmDelete(r)}
                          className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-extrabold text-rose-700 ring-1 ring-rose-200 transition hover:bg-rose-100"
                        >
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-10 text-center text-sm text-slate-500"
                  >
                    Không có dữ liệu.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Chi tiết user: ${selected.username}` : "Chi tiết"}
      >
        {selected ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-slate-500">Thông tin</div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {selected.fullName}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {selected.email}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-slate-500">Cập nhật</div>
              <div className="mt-1 text-sm font-bold text-slate-900">
                {new Date(selected.updatedAt).toLocaleString("vi-VN")}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? `Sửa user: ${edit.username}` : "Thêm người dùng"}
      >
        {edit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["username", "fullName", "email"].map((k) => (
                <div key={k}>
                  <div className="text-xs font-bold text-slate-500">
                    {k.toUpperCase()}
                  </div>
                  <input
                    value={form[k]}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, [k]: e.target.value }))
                    }
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                  />
                </div>
              ))}
              <div>
                <div className="text-xs font-bold text-slate-500">Role</div>
                <select
                  value={form.role}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, role: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                >
                  <option value="customer">Customer</option>
                  <option value="driver">Driver</option>
                  <option value="dispatcher">Dispatcher</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">
                  Trạng thái
                </div>
                <select
                  value={form.status}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, status: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                >
                  <option value="active">Hoạt động</option>
                  <option value="locked">Bị khóa</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={save}
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
              >
                Lưu
              </button>
              <button
                onClick={() => setEdit(null)}
                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-200"
              >
                Hủy
              </button>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title={
          confirmDelete ? `Xóa user: ${confirmDelete.username}` : "Xóa user"
        }
      >
        {confirmDelete ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <div className="font-extrabold">Bạn chắc chắn muốn xóa?</div>
              <div className="mt-1 text-sm">
                User{" "}
                <span className="font-extrabold">{confirmDelete.username}</span>{" "}
                sẽ bị xóa (demo).
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setRows((p) => p.filter((x) => x.id !== confirmDelete.id));
                  setConfirmDelete(null);
                  setSelected((p) => (p?.id === confirmDelete.id ? null : p));
                }}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-rose-700"
              >
                Xóa
              </button>
              <button
                onClick={() => setConfirmDelete(null)}
                className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-200"
              >
                Hủy
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
