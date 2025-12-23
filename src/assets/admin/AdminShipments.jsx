import { useMemo, useState } from "react";

const formatVND = (n) =>
  Number(n || 0).toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + " ₫";

const statusMeta = (s) => {
  switch (s) {
    case "pending":
      return {
        label: "Chờ xử lý",
        cls: "bg-amber-50 text-amber-700 ring-amber-200",
      };
    case "assigned":
      return {
        label: "Đã phân công",
        cls: "bg-indigo-50 text-indigo-700 ring-indigo-200",
      };
    case "picking":
      return {
        label: "Đang lấy hàng",
        cls: "bg-sky-50 text-sky-700 ring-sky-200",
      };
    case "delivering":
      return {
        label: "Đang giao",
        cls: "bg-blue-50 text-blue-700 ring-blue-200",
      };
    case "delivered":
      return {
        label: "Đã giao",
        cls: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      };
    case "failed":
      return {
        label: "Thất bại",
        cls: "bg-rose-50 text-rose-700 ring-rose-200",
      };
    case "canceled":
      return {
        label: "Đã hủy",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
    default:
      return {
        label: s || "Khác",
        cls: "bg-slate-50 text-slate-700 ring-slate-200",
      };
  }
};

const STATUSES = [
  { value: "all", label: "Tất cả" },
  { value: "pending", label: "Chờ xử lý" },
  { value: "assigned", label: "Đã phân công" },
  { value: "picking", label: "Đang lấy hàng" },
  { value: "delivering", label: "Đang giao" },
  { value: "delivered", label: "Đã giao" },
  { value: "failed", label: "Thất bại" },
  { value: "canceled", label: "Đã hủy" },
];

// Mock data (frontend-only)
const MOCK = [
  {
    id: 1,
    code: "SP100001",
    sender: "Nguyễn Văn A",
    receiver: "Trần Thị B",
    from: "Q.1, TP.HCM",
    to: "Q.7, TP.HCM",
    cod: 120000,
    fee: 25000,
    status: "delivering",
    updatedAt: "2025-12-19T09:12:00",
    note: "Giao giờ hành chính",
  },
  {
    id: 2,
    code: "SP100002",
    sender: "Phạm Minh",
    receiver: "Nguyễn Lan",
    from: "Thủ Đức",
    to: "Bình Thạnh",
    cod: 95000,
    fee: 22000,
    status: "pending",
    updatedAt: "2025-12-19T11:05:00",
    note: "Hàng dễ vỡ",
  },
  {
    id: 3,
    code: "SP100003",
    sender: "Lê Huy",
    receiver: "Võ An",
    from: "Q.3",
    to: "Gò Vấp",
    cod: 180000,
    fee: 28000,
    status: "delivered",
    updatedAt: "2025-12-18T16:25:00",
    note: "Đã thu COD",
  },
  {
    id: 4,
    code: "SP100004",
    sender: "Trần Nam",
    receiver: "Phạm Vy",
    from: "Q.10",
    to: "Thủ Đức",
    cod: 70000,
    fee: 30000,
    status: "failed",
    updatedAt: "2025-12-19T14:40:00",
    note: "Không liên hệ được người nhận",
  },
  {
    id: 5,
    code: "SP100005",
    sender: "Đặng Hào",
    receiver: "Mai Linh",
    from: "Q.5",
    to: "Q.8",
    cod: 155000,
    fee: 25000,
    status: "assigned",
    updatedAt: "2025-12-19T10:10:00",
    note: "Đợi tài xế đến lấy",
  },
  {
    id: 6,
    code: "SP100006",
    sender: "Ngọc Hân",
    receiver: "Thanh Tùng",
    from: "Bình Tân",
    to: "Tân Phú",
    cod: 0,
    fee: 20000,
    status: "picking",
    updatedAt: "2025-12-19T08:30:00",
    note: "Không COD",
  },
];

function Modal({ open, onClose, title, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-2xl -translate-x-1/2 -translate-y-1/2">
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

export default function AdminShipments() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);
  const [rows, setRows] = useState(MOCK);
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const [editForm, setEditForm] = useState({
    sender: "",
    receiver: "",
    from: "",
    to: "",
    cod: 0,
    fee: 0,
    note: "",
  });

  const pageSize = 6;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    return rows.filter((r) => {
      const okStatus = status === "all" ? true : r.status === status;

      const hay = `${r.code} ${r.sender} ${r.receiver} ${r.from} ${r.to}`
        .toLowerCase()
        .includes(q);

      return okStatus && (q ? hay : true);
    });
  }, [rows, query, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage]);

  const stats = useMemo(() => {
    const total = rows.length;
    const delivering = rows.filter((r) => r.status === "delivering").length;
    const pending = rows.filter((r) => r.status === "pending").length;
    const failed = rows.filter((r) => r.status === "failed").length;
    return { total, delivering, pending, failed };
  }, [rows]);

  const openDetail = (r) => setSelected(r);

  const updateStatus = (id, next) => {
    setRows((prev) =>
      prev.map((x) =>
        x.id === id
          ? { ...x, status: next, updatedAt: new Date().toISOString() }
          : x
      )
    );
    setSelected((prev) =>
      prev?.id === id
        ? { ...prev, status: next, updatedAt: new Date().toISOString() }
        : prev
    );
  };

  const resetFilters = () => {
    setQuery("");
    setStatus("all");
    setPage(1);
  };
  const openEdit = (r) => {
    setEdit(r);
    setEditForm({
      sender: r.sender || "",
      receiver: r.receiver || "",
      from: r.from || "",
      to: r.to || "",
      cod: r.cod || 0,
      fee: r.fee || 0,
      note: r.note || "",
    });
  };

  const saveEdit = () => {
    if (!edit) return;

    setRows((prev) =>
      prev.map((x) =>
        x.id === edit.id
          ? {
              ...x,
              sender: editForm.sender,
              receiver: editForm.receiver,
              from: editForm.from,
              to: editForm.to,
              cod: Number(editForm.cod || 0),
              fee: Number(editForm.fee || 0),
              note: editForm.note,
              updatedAt: new Date().toISOString(),
            }
          : x
      )
    );

    // nếu đang mở modal chi tiết cùng đơn thì sync luôn
    setSelected((prev) =>
      prev?.id === edit.id
        ? {
            ...prev,
            sender: editForm.sender,
            receiver: editForm.receiver,
            from: editForm.from,
            to: editForm.to,
            cod: Number(editForm.cod || 0),
            fee: Number(editForm.fee || 0),
            note: editForm.note,
            updatedAt: new Date().toISOString(),
          }
        : prev
    );

    setEdit(null);
  };

  const doDelete = () => {
    if (!confirmDelete) return;
    const id = confirmDelete.id;

    setRows((prev) => prev.filter((x) => x.id !== id));
    setConfirmDelete(null);

    // nếu đang mở modal chi tiết đúng đơn đó thì đóng
    setSelected((prev) => (prev?.id === id ? null : prev));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            📦 Quản lý đơn hàng
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Bảng quản lý đơn (frontend-only): search, filter, hover, modal, cập
            nhật trạng thái.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 ring-1 ring-slate-200">
            Tổng: {stats.total}
          </span>
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 ring-1 ring-blue-200">
            Đang giao: {stats.delivering}
          </span>
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200">
            Chờ xử lý: {stats.pending}
          </span>
          <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-bold text-rose-700 ring-1 ring-rose-200">
            Thất bại: {stats.failed}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg transition">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-3 sm:flex-row">
            <div className="flex-1">
              <div className="text-xs font-bold text-slate-500">Tìm kiếm</div>
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Nhập mã đơn, tên người gửi/nhận, địa chỉ..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              />
            </div>

            <div className="sm:w-56">
              <div className="text-xs font-bold text-slate-500">Trạng thái</div>
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              >
                {STATUSES.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={resetFilters}
              className="rounded-xl bg-slate-100 px-4 py-2 text-sm font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-200"
            >
              Reset
            </button>

            <button
              onClick={() => alert("Demo: xuất Excel/PDF sẽ làm sau")}
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
            >
              Xuất báo cáo
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg transition">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-sm font-extrabold text-slate-900">
            Danh sách đơn
          </div>
          <div className="text-xs font-semibold text-slate-500">
            Hiển thị {pageRows.length}/{filtered.length}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-3 pr-3">Mã</th>
                <th className="py-3 pr-3">Người gửi</th>
                <th className="py-3 pr-3">Người nhận</th>
                <th className="py-3 pr-3">COD</th>
                <th className="py-3 pr-3">Trạng thái</th>
                <th className="py-3 pr-3">Cập nhật</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {pageRows.map((r) => {
                const meta = statusMeta(r.status);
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
                    <td className="py-3 pr-3 text-slate-800">{r.sender}</td>
                    <td className="py-3 pr-3 text-slate-800">{r.receiver}</td>
                    <td className="py-3 pr-3 font-bold text-slate-800">
                      {formatVND(r.cod)}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${meta.cls}`}
                      >
                        {meta.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-xs text-slate-500">
                      {new Date(r.updatedAt).toLocaleString("vi-VN")}
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-2">
                        <button
                          onClick={() => openDetail(r)}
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

              {!pageRows.length ? (
                <tr>
                  <td
                    colSpan={7}
                    className="py-10 text-center text-sm text-slate-500"
                  >
                    Không có dữ liệu phù hợp bộ lọc.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-xs font-semibold text-slate-500">
            Trang {safePage}/{totalPages}
          </div>
          <div className="flex gap-2">
            <button
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-200 disabled:opacity-50 disabled:hover:bg-slate-100"
            >
              Trước
            </button>
            <button
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-200 disabled:opacity-50 disabled:hover:bg-slate-100"
            >
              Sau
            </button>
          </div>
        </div>
      </div>

      {/* Modal detail */}
      {/* Modal Edit */}
      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit ? `Sửa đơn: ${edit.code}` : "Sửa đơn"}
      >
        {edit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <div className="text-xs font-bold text-slate-500">
                  Người gửi
                </div>
                <input
                  value={editForm.sender}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, sender: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500">
                  Người nhận
                </div>
                <input
                  value={editForm.receiver}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, receiver: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500">Điểm gửi</div>
                <input
                  value={editForm.from}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, from: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500">
                  Điểm nhận
                </div>
                <input
                  value={editForm.to}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, to: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500">COD</div>
                <input
                  type="number"
                  value={editForm.cod}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, cod: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <div className="text-xs font-bold text-slate-500">Phí giao</div>
                <input
                  type="number"
                  value={editForm.fee}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, fee: e.target.value }))
                  }
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div className="sm:col-span-2">
                <div className="text-xs font-bold text-slate-500">Ghi chú</div>
                <textarea
                  value={editForm.note}
                  onChange={(e) =>
                    setEditForm((p) => ({ ...p, note: e.target.value }))
                  }
                  className="mt-1 h-24 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={saveEdit}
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

      {/* Modal Confirm Delete */}
      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title={confirmDelete ? `Xóa đơn: ${confirmDelete.code}` : "Xóa đơn"}
      >
        {confirmDelete ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <div className="font-extrabold">Bạn chắc chắn muốn xóa?</div>
              <div className="mt-1 text-sm">
                Đơn <span className="font-extrabold">{confirmDelete.code}</span>{" "}
                sẽ bị xóa khỏi danh sách (demo frontend-only).
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={doDelete}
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
