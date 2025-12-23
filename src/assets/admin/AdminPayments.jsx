import { useMemo, useState } from "react";

const formatVND = (n) =>
  Number(n || 0).toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + " ₫";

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

const payMeta = (s) => {
  switch (s) {
    case "paid":
      return {
        label: "Đã thanh toán",
        cls: "bg-emerald-50 text-emerald-700 ring-emerald-200",
      };
    case "pending":
      return {
        label: "Chờ thanh toán",
        cls: "bg-amber-50 text-amber-700 ring-amber-200",
      };
    case "refunded":
      return {
        label: "Hoàn tiền",
        cls: "bg-violet-50 text-violet-700 ring-violet-200",
      };
    case "failed":
      return {
        label: "Thất bại",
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
    code: "PAY-001",
    shipment: "SP100001",
    method: "MoMo",
    amount: 145000,
    status: "paid",
    createdAt: "2025-12-19T10:30:00",
    note: "Thanh toán phí + COD",
  },
  {
    id: 2,
    code: "PAY-002",
    shipment: "SP100002",
    method: "Cash",
    amount: 117000,
    status: "pending",
    createdAt: "2025-12-19T11:10:00",
    note: "Thu tiền khi giao",
  },
  {
    id: 3,
    code: "PAY-003",
    shipment: "SP100004",
    method: "Bank",
    amount: 100000,
    status: "failed",
    createdAt: "2025-12-18T16:00:00",
    note: "Lỗi giao dịch",
  },
];

export default function AdminPayments() {
  const [rows, setRows] = useState(MOCK);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState(null);
  const [edit, setEdit] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [form, setForm] = useState({
    code: "",
    shipment: "",
    method: "MoMo",
    amount: 0,
    status: "pending",
    note: "",
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const okS = status === "all" ? true : r.status === status;
      const okQ = q
        ? `${r.code} ${r.shipment} ${r.method} ${r.note}`
            .toLowerCase()
            .includes(q)
        : true;
      return okS && okQ;
    });
  }, [rows, query, status]);

  const totalAmount = useMemo(
    () => filtered.reduce((acc, x) => acc + Number(x.amount || 0), 0),
    [filtered]
  );

  const openCreate = () => {
    setEdit({ id: null });
    setForm({
      code: "",
      shipment: "",
      method: "MoMo",
      amount: 0,
      status: "pending",
      note: "",
    });
  };
  const openEdit = (r) => {
    setEdit(r);
    setForm({
      code: r.code,
      shipment: r.shipment,
      method: r.method,
      amount: r.amount,
      status: r.status,
      note: r.note || "",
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
          amount: Number(form.amount || 0),
          createdAt: now,
        },
        ...p,
      ]);
    } else {
      setRows((p) =>
        p.map((x) =>
          x.id === edit.id
            ? { ...x, ...form, amount: Number(form.amount || 0) }
            : x
        )
      );
      setSelected((p) => (p?.id === edit.id ? { ...p, ...form } : p));
    }
    setEdit(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            💳 Quản lý thanh toán
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Theo dõi giao dịch: tìm kiếm, lọc trạng thái, thêm/sửa/xóa, chi
            tiết.
          </p>
        </div>
        <button
          onClick={openCreate}
          className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-extrabold text-white transition hover:bg-slate-800"
        >
          + Thêm giao dịch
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
                placeholder="Mã giao dịch, mã đơn, phương thức..."
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              />
            </div>
            <div className="sm:w-56">
              <div className="text-xs font-bold text-slate-500">Trạng thái</div>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-slate-200"
              >
                <option value="all">Tất cả</option>
                <option value="paid">Đã thanh toán</option>
                <option value="pending">Chờ thanh toán</option>
                <option value="refunded">Hoàn tiền</option>
                <option value="failed">Thất bại</option>
              </select>
            </div>
          </div>
          <div className="text-xs font-semibold text-slate-500">
            Tổng tiền (lọc):{" "}
            <span className="font-extrabold text-slate-900">
              {formatVND(totalAmount)}
            </span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-3 pr-3">Mã</th>
                <th className="py-3 pr-3">Đơn</th>
                <th className="py-3 pr-3">Phương thức</th>
                <th className="py-3 pr-3">Số tiền</th>
                <th className="py-3 pr-3">Trạng thái</th>
                <th className="py-3 pr-3">Thời gian</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const m = payMeta(r.status);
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
                      {r.shipment}
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{r.method}</td>
                    <td className="py-3 pr-3 font-extrabold text-slate-900">
                      {formatVND(r.amount)}
                    </td>
                    <td className="py-3 pr-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${m.cls}`}
                      >
                        {m.label}
                      </span>
                    </td>
                    <td className="py-3 pr-3 text-xs text-slate-500">
                      {new Date(r.createdAt).toLocaleString("vi-VN")}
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
        title={selected ? `Chi tiết giao dịch: ${selected.code}` : "Chi tiết"}
      >
        {selected ? (
          <div className="space-y-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-slate-500">Ghi chú</div>
              <div className="mt-1 text-sm font-semibold text-slate-800">
                {selected.note || "—"}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={!!edit}
        onClose={() => setEdit(null)}
        title={edit?.id ? `Sửa giao dịch: ${edit.code}` : "Thêm giao dịch"}
      >
        {edit ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {["code", "shipment", "method"].map((k) => (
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
                <div className="text-xs font-bold text-slate-500">Số tiền</div>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, amount: e.target.value }))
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
                  <option value="pending">Chờ thanh toán</option>
                  <option value="paid">Đã thanh toán</option>
                  <option value="refunded">Hoàn tiền</option>
                  <option value="failed">Thất bại</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <div className="text-xs font-bold text-slate-500">Ghi chú</div>
                <textarea
                  value={form.note}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, note: e.target.value }))
                  }
                  className="mt-1 h-24 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-200"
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
        title={
          confirmDelete
            ? `Xóa giao dịch: ${confirmDelete.code}`
            : "Xóa giao dịch"
        }
      >
        {confirmDelete ? (
          <div className="space-y-4">
            <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-800">
              <div className="font-extrabold">Bạn chắc chắn muốn xóa?</div>
              <div className="mt-1 text-sm">
                Giao dịch{" "}
                <span className="font-extrabold">{confirmDelete.code}</span> sẽ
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
