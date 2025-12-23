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

const tierMeta = (t) => {
  switch (t) {
    case "vip":
      return {
        label: "VIP",
        cls: "bg-violet-50 text-violet-700 ring-violet-200",
      };
    case "gold":
      return {
        label: "Gold",
        cls: "bg-amber-50 text-amber-700 ring-amber-200",
      };
    default:
      return {
        label: "Standard",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
  }
};

const MOCK = [
  {
    id: 1,
    code: "CUS-001",
    name: "Nguyễn Bảo Minh",
    phone: "0909 000 111",
    email: "minh@example.com",
    tier: "vip",
    orders: 42,
    updatedAt: "2025-12-19T11:20:00",
  },
  {
    id: 2,
    code: "CUS-002",
    name: "Trần Thảo",
    phone: "0908 222 333",
    email: "thao@example.com",
    tier: "gold",
    orders: 18,
    updatedAt: "2025-12-19T09:05:00",
  },
  {
    id: 3,
    code: "CUS-003",
    name: "Phạm Đức",
    phone: "0907 444 555",
    email: "duc@example.com",
    tier: "standard",
    orders: 6,
    updatedAt: "2025-12-18T15:40:00",
  },
];

export default function AdminCustomers() {
  const [rows, setRows] = useState(MOCK);
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("all");
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [form, setForm] = useState({
    code: "",
    name: "",
    phone: "",
    email: "",
    tier: "standard",
    orders: 0,
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const okTier = tier === "all" ? true : r.tier === tier;
      const okQuery = q
        ? `${r.code} ${r.name} ${r.phone} ${r.email}`.toLowerCase().includes(q)
        : true;
      return okTier && okQuery;
    });
  }, [rows, query, tier]);

  const openCreate = () => {
    setEdit({ id: null });
    setForm({
      code: "",
      name: "",
      phone: "",
      email: "",
      tier: "standard",
      orders: 0,
    });
  };

  const openEdit = (r) => {
    setEdit(r);
    setForm({
      code: r.code,
      name: r.name,
      phone: r.phone,
      email: r.email,
      tier: r.tier,
      orders: r.orders,
    });
  };

  const save = () => {
    if (!edit) return;
    const now = new Date().toISOString();
    if (!edit.id) {
      const nextId = Math.max(0, ...rows.map((x) => x.id)) + 1;
      setRows((p) => [
        {
          id: nextId,
          ...form,
          orders: Number(form.orders || 0),
          updatedAt: now,
        },
        ...p,
      ]);
    } else {
      setRows((p) =>
        p.map((x) =>
          x.id === edit.id
            ? {
                ...x,
                ...form,
                orders: Number(form.orders || 0),
                updatedAt: now,
              }
            : x
        )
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
            👥 Quản lý khách hàng
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Tìm kiếm, lọc hạng, thêm/sửa/xóa, xem chi tiết.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
        >
          + Thêm khách hàng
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
                placeholder="Mã, tên, SĐT, email..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="sm:w-56">
              <div className="text-xs font-bold text-slate-500">Hạng</div>
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              >
                <option value="all">Tất cả</option>
                <option value="vip">VIP</option>
                <option value="gold">Gold</option>
                <option value="standard">Standard</option>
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
                <th className="py-3 pr-3">Mã</th>
                <th className="py-3 pr-3">Tên</th>
                <th className="py-3 pr-3">SĐT</th>
                <th className="py-3 pr-3">Email</th>
                <th className="py-3 pr-3">Hạng</th>
                <th className="py-3 pr-3">Đơn</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const t = tierMeta(r.tier);
                return (
                  <tr
                    key={r.id}
                    className="group border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="py-3 pr-3">
                      <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-extrabold text-slate-700 ring-1 ring-slate-200 transition group-hover:bg-white">
                        {r.code}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-semibold text-slate-900">
                      {r.name}
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{r.phone}</td>
                    <td className="py-3 pr-3 text-slate-700">{r.email}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${t.cls}`}
                      >
                        {t.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-bold text-slate-800">
                      {Number(r.orders || 0).toLocaleString("vi-VN")}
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
                    colSpan={7}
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
        title={selected ? `Chi tiết khách: ${selected.code}` : "Chi tiết"}
      >
        {selected ? (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-slate-500">Thông tin</div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {selected.name}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {selected.phone}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                {selected.email}
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-slate-500">Thống kê</div>
              <div className="mt-1 text-sm font-extrabold text-slate-900">
                {selected.orders} đơn
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Cập nhật: {new Date(selected.updatedAt).toLocaleString("vi-VN")}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? `Sửa khách: ${edit.code}` : "Thêm khách hàng"}
      >
        {edit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["code", "name", "phone", "email"].map((k) => (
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
                <div className="text-xs font-bold text-slate-500">Hạng</div>
                <select
                  value={form.tier}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, tier: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                >
                  <option value="standard">Standard</option>
                  <option value="gold">Gold</option>
                  <option value="vip">VIP</option>
                </select>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">Số đơn</div>
                <input
                  type="number"
                  value={form.orders}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, orders: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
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
        title={confirmDelete ? `Xóa khách: ${confirmDelete.code}` : "Xóa khách"}
      >
        {confirmDelete ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <div className="font-extrabold">Bạn chắc chắn muốn xóa?</div>
              <div className="mt-1 text-sm">
                Khách{" "}
                <span className="font-extrabold">{confirmDelete.name}</span> sẽ
                bị xóa (demo).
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
