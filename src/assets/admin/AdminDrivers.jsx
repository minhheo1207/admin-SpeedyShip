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

const statusMeta = (s) => {
  switch (s) {
    case "active":
      return {
        label: "Đang hoạt động",
        cls: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      };
    case "offline":
      return {
        label: "Offline",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
    case "blocked":
      return {
        label: "Bị khóa",
        cls: "bg-rose-50 text-rose-700 ring-rose-200",
      };
    default:
      return {
        label: s || "Khác",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
  }
};

const MOCK = [
  {
    id: 1,
    code: "DRV-001",
    name: "Nguyễn Văn H",
    phone: "0901 111 222",
    vehicle: "59X1-123.45",
    status: "active",
    deliveries: 128,
    rating: 4.8,
    updatedAt: "2025-12-19T10:12:00",
  },
  {
    id: 2,
    code: "DRV-002",
    name: "Trần Minh K",
    phone: "0902 333 444",
    vehicle: "51F-888.99",
    status: "offline",
    deliveries: 74,
    rating: 4.6,
    updatedAt: "2025-12-19T09:40:00",
  },
  {
    id: 3,
    code: "DRV-003",
    name: "Phạm Quốc T",
    phone: "0903 555 666",
    vehicle: "60B-456.12",
    status: "blocked",
    deliveries: 12,
    rating: 4.1,
    updatedAt: "2025-12-18T16:20:00",
  },
];

export default function AdminDrivers() {
  const [rows, setRows] = useState(MOCK);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [form, setForm] = useState({
    code: "",
    name: "",
    phone: "",
    vehicle: "",
    status: "active",
    deliveries: 0,
    rating: 4.5,
  });

  const stats = useMemo(() => {
    const total = rows.length;
    const active = rows.filter((x) => x.status === "active").length;
    const blocked = rows.filter((x) => x.status === "blocked").length;
    return { total, active, blocked };
  }, [rows]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const okFilter = filter === "all" ? true : r.status === filter;
      const okQuery = q
        ? `${r.code} ${r.name} ${r.phone} ${r.vehicle}`
            .toLowerCase()
            .includes(q)
        : true;
      return okFilter && okQuery;
    });
  }, [rows, query, filter]);

  const openCreate = () => {
    setEdit({ id: null });
    setForm({
      code: "",
      name: "",
      phone: "",
      vehicle: "",
      status: "active",
      deliveries: 0,
      rating: 4.5,
    });
  };

  const openEdit = (r) => {
    setEdit(r);
    setForm({
      code: r.code,
      name: r.name,
      phone: r.phone,
      vehicle: r.vehicle,
      status: r.status,
      deliveries: r.deliveries,
      rating: r.rating,
    });
  };

  const save = () => {
    if (!edit) return;
    const now = new Date().toISOString();

    if (!edit.id) {
      const nextId = Math.max(0, ...rows.map((x) => x.id)) + 1;
      setRows((prev) => [
        {
          id: nextId,
          ...form,
          deliveries: Number(form.deliveries || 0),
          rating: Number(form.rating || 0),
          updatedAt: now,
        },
        ...prev,
      ]);
    } else {
      setRows((prev) =>
        prev.map((x) =>
          x.id === edit.id
            ? {
                ...x,
                ...form,
                deliveries: Number(form.deliveries || 0),
                rating: Number(form.rating || 0),
                updatedAt: now,
              }
            : x
        )
      );
      setSelected((prev) =>
        prev?.id === edit.id ? { ...prev, ...form, updatedAt: now } : prev
      );
    }
    setEdit(null);
  };

  const doDelete = () => {
    if (!confirmDelete) return;
    const id = confirmDelete.id;
    setRows((prev) => prev.filter((x) => x.id !== id));
    setConfirmDelete(null);
    setSelected((prev) => (prev?.id === id ? null : prev));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            🛵 Quản lý tài xế
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Danh sách tài xế: tìm kiếm, lọc trạng thái, thêm/sửa/xóa, xem chi
            tiết.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
            Tổng: {stats.total}
          </span>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
            Active: {stats.active}
          </span>
          <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
            Khóa: {stats.blocked}
          </span>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <div className="text-xs font-bold text-slate-500">Tìm kiếm</div>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Mã, tên, SĐT, biển số..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="sm:w-56">
              <div className="text-xs font-bold text-slate-500">Trạng thái</div>
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              >
                <option value="all">Tất cả</option>
                <option value="active">Đang hoạt động</option>
                <option value="offline">Offline</option>
                <option value="blocked">Bị khóa</option>
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={openCreate}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
            >
              + Thêm tài xế
            </button>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-extrabold text-slate-900">
            Danh sách tài xế
          </div>
          <div className="text-xs font-semibold text-slate-500">
            {filtered.length} bản ghi
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-3 pr-3">Mã</th>
                <th className="py-3 pr-3">Tên</th>
                <th className="py-3 pr-3">SĐT</th>
                <th className="py-3 pr-3">Biển số</th>
                <th className="py-3 pr-3">Trạng thái</th>
                <th className="py-3 pr-3">Chuyến</th>
                <th className="py-3 pr-3">Đánh giá</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const m = statusMeta(r.status);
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
                    <td className="py-3 pr-3 text-slate-700">{r.vehicle}</td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${m.cls}`}
                      >
                        {m.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3 font-bold text-slate-800">
                      {Number(r.deliveries || 0).toLocaleString("vi-VN")}
                    </td>
                    <td className="py-3 pr-3 font-bold text-slate-800">
                      {Number(r.rating || 0).toFixed(1)}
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
                    colSpan={8}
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

      {/* Detail */}
      <Modal
        open={!!selected}
        onClose={() => setSelected(null)}
        title={selected ? `Chi tiết tài xế: ${selected.code}` : "Chi tiết"}
      >
        {selected ? (
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold text-slate-500">
                  Thông tin
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {selected.name}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {selected.phone}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  {selected.vehicle}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-bold text-slate-500">
                  Hiệu suất
                </div>
                <div className="mt-1 text-sm font-extrabold text-slate-900">
                  {selected.deliveries} chuyến
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Rating: {Number(selected.rating).toFixed(1)}
                </div>
                <div className="mt-1 text-xs text-slate-500">
                  Cập nhật:{" "}
                  {new Date(selected.updatedAt).toLocaleString("vi-VN")}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      {/* Edit/Create */}
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? `Sửa tài xế: ${edit.code}` : "Thêm tài xế"}
      >
        {edit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="text-xs font-bold text-slate-500">Mã</div>
                <input
                  value={form.code}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, code: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">Tên</div>
                <input
                  value={form.name}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, name: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">SĐT</div>
                <input
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">Biển số</div>
                <input
                  value={form.vehicle}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, vehicle: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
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
                  <option value="active">Đang hoạt động</option>
                  <option value="offline">Offline</option>
                  <option value="blocked">Bị khóa</option>
                </select>
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500">Chuyến</div>
                <input
                  type="number"
                  value={form.deliveries}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, deliveries: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs font-bold text-slate-500">Rating</div>
                <input
                  type="number"
                  step="0.1"
                  value={form.rating}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, rating: e.target.value }))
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

      {/* Delete */}
      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title={
          confirmDelete ? `Xóa tài xế: ${confirmDelete.code}` : "Xóa tài xế"
        }
      >
        {confirmDelete ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <div className="font-extrabold">Bạn chắc chắn muốn xóa?</div>
              <div className="mt-1 text-sm">
                Tài xế{" "}
                <span className="font-extrabold">{confirmDelete.name}</span> sẽ
                bị xóa (demo frontend-only).
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setRows((p) => p.filter((x) => x.id !== confirmDelete.id));
                  setConfirmDelete(null);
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
