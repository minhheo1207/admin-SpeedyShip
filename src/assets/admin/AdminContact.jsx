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

const meta = (s) => {
  switch (s) {
    case "new":
      return { label: "Mới", cls: "bg-amber-50 text-amber-700 ring-amber-200" };
    case "processing":
      return {
        label: "Đang xử lý",
        cls: "bg-indigo-50 text-indigo-700 ring-indigo-200",
      };
    case "done":
      return {
        label: "Đã xử lý",
        cls: "bg-emerald-50 text-emerald-700 ring-emerald-200",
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
    name: "Nguyễn Lan",
    email: "lan@gmail.com",
    subject: "Hỏi về phí giao hàng",
    status: "new",
    createdAt: "2025-12-19T09:30:00",
    message: "Cho mình hỏi phí giao nội thành tính như nào?",
  },
  {
    id: 2,
    name: "Trần Hải",
    email: "hai@gmail.com",
    subject: "Khiếu nại giao trễ",
    status: "processing",
    createdAt: "2025-12-19T10:15:00",
    message: "Đơn SP100002 giao trễ, xin hỗ trợ.",
  },
  {
    id: 3,
    name: "Phạm Vy",
    email: "vy@gmail.com",
    subject: "Hợp tác doanh nghiệp",
    status: "done",
    createdAt: "2025-12-18T14:00:00",
    message: "Bên mình muốn ký hợp đồng giao hàng.",
  },
];

export default function AdminContact() {
  const [rows, setRows] = useState(MOCK);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const okS = status === "all" ? true : r.status === status;
      const okQ = q
        ? `${r.name} ${r.email} ${r.subject} ${r.message}`
            .toLowerCase()
            .includes(q)
        : true;
      return okS && okQ;
    });
  }, [rows, query, status]);

  const updateStatus = (id, next) => {
    setRows((p) => p.map((x) => (x.id === id ? { ...x, status: next } : x)));
    setSelected((p) => (p?.id === id ? { ...p, status: next } : p));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">
            ☎️ Quản lý liên hệ
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Danh sách form liên hệ: tìm kiếm, lọc, xem chi tiết, cập nhật trạng
            thái.
          </p>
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
                placeholder="Tên, email, tiêu đề, nội dung..."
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
                <option value="new">Mới</option>
                <option value="processing">Đang xử lý</option>
                <option value="done">Đã xử lý</option>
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
                <th className="py-3 pr-3">Người gửi</th>
                <th className="py-3 pr-3">Email</th>
                <th className="py-3 pr-3">Tiêu đề</th>
                <th className="py-3 pr-3">Trạng thái</th>
                <th className="py-3 pr-3">Thời gian</th>
                <th className="py-3 text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((r) => {
                const m = meta(r.status);
                return (
                  <tr
                    key={r.id}
                    className="group border-t border-slate-100 transition hover:bg-slate-50"
                  >
                    <td className="py-3 pr-3 font-semibold text-slate-900">
                      {r.name}
                    </td>
                    <td className="py-3 pr-3 text-slate-700">{r.email}</td>
                    <td className="py-3 pr-3 text-slate-700">{r.subject}</td>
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
                      <button
                        onClick={() => setSelected(r)}
                        className="rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-slate-800 ring-1 ring-slate-200 transition hover:bg-slate-100"
                      >
                        Xem
                      </button>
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
        title={
          selected
            ? `Chi tiết liên hệ: ${selected.subject}`
            : "Chi tiết liên hệ"
        }
      >
        {selected ? (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-bold text-slate-500">Nội dung</div>
              <div className="mt-2 text-sm font-semibold text-slate-800 whitespace-pre-wrap">
                {selected.message}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <div className="text-xs font-bold text-slate-500">
                Cập nhật trạng thái
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                {["new", "processing", "done"].map((s) => (
                  <button
                    key={s}
                    onClick={() => updateStatus(selected.id, s)}
                    className={[
                      "rounded-full px-3 py-1.5 text-xs font-extrabold ring-1 transition",
                      selected.status === s
                        ? "bg-slate-900 text-white ring-slate-900"
                        : "bg-slate-50 text-slate-700 ring-slate-200 hover:bg-slate-100",
                    ].join(" ")}
                  >
                    {meta(s).label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
