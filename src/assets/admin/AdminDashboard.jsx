// Tổng quan hệ thống
import { useEffect, useMemo, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

const formatVND = (n) =>
  Number(n || 0).toLocaleString("vi-VN", { maximumFractionDigits: 0 }) + " ₫";

const statusLabel = (s) => {
  switch (s) {
    case "pending":
      return "Chờ xử lý";
    case "assigned":
      return "Đã phân công";
    case "picking":
      return "Đang lấy hàng";
    case "delivering":
      return "Đang giao";
    case "delivered":
      return "Đã giao";
    case "completed":
      return "Hoàn tất";
    case "failed":
      return "Thất bại";
    case "canceled":
    case "cancelled":
      return "Đã hủy";
    default:
      return s || "Khác";
  }
};

const statusColor = (s) => {
  switch (s) {
    case "pending":
      return "bg-yellow-100 text-yellow-800 ring-yellow-200";
    case "delivering":
    case "picking":
    case "assigned":
      return "bg-blue-100 text-blue-800 ring-blue-200";
    case "delivered":
    case "completed":
      return "bg-green-100 text-green-800 ring-green-200";
    case "failed":
      return "bg-red-100 text-red-800 ring-red-200";
    case "canceled":
    case "cancelled":
      return "bg-gray-100 text-gray-700 ring-gray-200";
    default:
      return "bg-slate-100 text-slate-700 ring-slate-200";
  }
};

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="h-4 w-28 rounded bg-slate-100" />
      <div className="mt-3 h-8 w-40 rounded bg-slate-100" />
      <div className="mt-4 h-3 w-24 rounded bg-slate-100" />
    </div>
  );
}

function StatCard({ title, value, sub, trend = "up" }) {
  const badge =
    trend === "up"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : trend === "down"
      ? "bg-rose-50 text-rose-700 ring-rose-200"
      : "bg-slate-50 text-slate-700 ring-slate-200";

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg">
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-blue-50 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {value}
          </p>
        </div>
        {sub ? (
          <span
            className={`mt-0.5 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${badge}`}
          >
            {sub}
          </span>
        ) : null}
      </div>
    </div>
  );
}

function Panel({ title, subtitle, right, children }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">{title}</h3>
          {subtitle ? (
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          ) : null}
        </div>
        {right ? <div className="shrink-0">{right}</div> : null}
      </div>
      {children}
    </div>
  );
}

function EmptyState({ text }) {
  return (
    <div className="flex h-56 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50">
      <p className="text-sm text-slate-500">{text}</p>
    </div>
  );
}

// Tooltip đẹp hơn
function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-slate-200 bg-white/95 px-3 py-2 shadow-lg backdrop-blur">
      <div className="text-xs font-semibold text-slate-600">{label}</div>
      <div className="mt-1 space-y-1">
        {payload.map((p, i) => (
          <div key={i} className="flex items-center justify-between gap-6">
            <span className="text-xs text-slate-600">{p.name}</span>
            <span className="text-xs font-bold text-slate-900">
              {formatter ? formatter(p.value) : String(p.value)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // ✅ FRONTEND ONLY: Mock data (không gọi backend)
  useEffect(() => {
    setLoading(true);
    setErr("");

    const t = setTimeout(() => {
      setStats({
        totalShipments: 1280,
        totalDrivers: 86,
        totalCustomers: 540,
        totalRevenue: 285000000,

        shipmentStats: [
          { status: "pending", count: 120 },
          { status: "delivering", count: 260 },
          { status: "delivered", count: 820 },
          { status: "failed", count: 80 },
        ],

        monthlyRevenue: [
          { month: "T1", total: 18000000 },
          { month: "T2", total: 22000000 },
          { month: "T3", total: 26000000 },
          { month: "T4", total: 21000000 },
          { month: "T5", total: 32000000 },
          { month: "T6", total: 38000000 },
          { month: "T7", total: 42000000 },
          { month: "T8", total: 36000000 },
          { month: "T9", total: 48000000 },
        ],

        monthlyShipments: [
          { month: "T1", count: 90 },
          { month: "T2", count: 110 },
          { month: "T3", count: 140 },
          { month: "T4", count: 125 },
          { month: "T5", count: 180 },
          { month: "T6", count: 210 },
          { month: "T7", count: 240 },
          { month: "T8", count: 205 },
          { month: "T9", count: 280 },
        ],

        topDrivers: [
          { name: "Trần Văn Tài", deliveries: 168 },
          { name: "Nguyễn Hoàng", deliveries: 152 },
          { name: "Lê Minh", deliveries: 139 },
          { name: "Phạm Long", deliveries: 126 },
          { name: "Võ Hải", deliveries: 118 },
        ],

        recentOrders: [
          {
            id: 1,
            tracking_code: "SP100001",
            sender_name: "Nguyễn Văn A",
            receiver_name: "Trần Thị B",
            cod_amount: 120000,
            status: "delivering",
            updated_at: new Date().toISOString(),
          },
          {
            id: 2,
            tracking_code: "SP100002",
            sender_name: "Phạm Minh",
            receiver_name: "Nguyễn Lan",
            cod_amount: 95000,
            status: "pending",
            updated_at: new Date().toISOString(),
          },
          {
            id: 3,
            tracking_code: "SP100003",
            sender_name: "Lê Huy",
            receiver_name: "Võ An",
            cod_amount: 180000,
            status: "delivered",
            updated_at: new Date().toISOString(),
          },
          {
            id: 4,
            tracking_code: "SP100004",
            sender_name: "Trần Nam",
            receiver_name: "Phạm Vy",
            cod_amount: 70000,
            status: "failed",
            updated_at: new Date().toISOString(),
          },
          {
            id: 5,
            tracking_code: "SP100005",
            sender_name: "Đặng Hào",
            receiver_name: "Mai Linh",
            cod_amount: 155000,
            status: "delivering",
            updated_at: new Date().toISOString(),
          },
        ],
      });

      setLoading(false);
    }, 500);

    return () => clearTimeout(t);
  }, []);

  const shipmentStatusData = useMemo(() => {
    const raw = stats?.shipmentStats || [];
    return Array.isArray(raw)
      ? raw.map((x) => ({
          name: statusLabel(x.status),
          status: x.status,
          value: Number(x.count || 0),
        }))
      : [];
  }, [stats]);

  const monthlyRevenue = useMemo(() => stats?.monthlyRevenue || [], [stats]);
  const monthlyShipments = useMemo(
    () => stats?.monthlyShipments || [],
    [stats]
  );
  const topDrivers = useMemo(() => stats?.topDrivers || [], [stats]);
  const recentOrders = useMemo(() => stats?.recentOrders || [], [stats]);

  const totals = useMemo(() => {
    const totalShipments = Number(stats?.totalShipments || 0);
    const totalDrivers = Number(stats?.totalDrivers || 0);
    const totalCustomers = Number(stats?.totalCustomers || 0);
    const totalRevenue = Number(stats?.totalRevenue || 0);

    const delivering =
      (stats?.shipmentStats || [])?.find?.((s) => s.status === "delivering")
        ?.count || 0;

    return {
      totalShipments,
      totalDrivers,
      totalCustomers,
      totalRevenue,
      delivering: Number(delivering || 0),
    };
  }, [stats]);

  const PIE_COLORS = ["#2563EB", "#10B981", "#F59E0B", "#EF4444", "#64748B"];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            📊 Admin Dashboard
          </h1>
        </div>

        <div className="flex gap-2">
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
            Frontend Only
          </span>
        </div>
      </div>

      {err ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-700">
          <div className="font-bold">Lỗi</div>
          <div className="text-sm">{err}</div>
        </div>
      ) : null}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          <>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </>
        ) : (
          <>
            <StatCard
              title="Tổng đơn hàng"
              value={totals.totalShipments.toLocaleString("vi-VN")}
              sub={`Đang giao: ${totals.delivering}`}
              trend="neutral"
            />
            <StatCard
              title="Tổng tài xế"
              value={totals.totalDrivers.toLocaleString("vi-VN")}
              sub="Theo dõi hoạt động"
              trend="up"
            />
            <StatCard
              title="Tổng khách hàng"
              value={totals.totalCustomers.toLocaleString("vi-VN")}
              sub="Tài khoản hệ thống"
              trend="up"
            />
            <StatCard
              title="Doanh thu"
              value={formatVND(totals.totalRevenue)}
              sub="Tổng cộng"
              trend="up"
            />
          </>
        )}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Left */}
        <div className="space-y-6 lg:col-span-2">
          <Panel
            title="Doanh thu theo tháng"
            subtitle="Xu hướng doanh thu theo thời gian."
          >
            {loading ? (
              <EmptyState text="Đang tải biểu đồ..." />
            ) : monthlyRevenue.length ? (
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={monthlyRevenue}
                    margin={{ left: 0, right: 16, top: 10, bottom: 10 }}
                  >
                    <defs>
                      <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="5%"
                          stopColor="#2563EB"
                          stopOpacity={0.25}
                        />
                        <stop
                          offset="95%"
                          stopColor="#2563EB"
                          stopOpacity={0.02}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis
                      tick={{ fontSize: 12 }}
                      tickFormatter={(v) => `${Math.round(v / 1000)}k`}
                    />
                    <Tooltip
                      content={<ChartTooltip formatter={(v) => formatVND(v)} />}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="total"
                      name="Doanh thu"
                      stroke="#2563EB"
                      strokeWidth={2.5}
                      fill="url(#revFill)"
                      activeDot={{ r: 6 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState text="Chưa có dữ liệu doanh thu." />
            )}
          </Panel>

          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <Panel
              title="Sản lượng đơn theo tháng"
              subtitle="Số đơn phát sinh theo timeline."
            >
              {loading ? (
                <EmptyState text="Đang tải biểu đồ..." />
              ) : monthlyShipments.length ? (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={monthlyShipments}
                      margin={{ left: 0, right: 16, top: 10, bottom: 10 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip content={<ChartTooltip />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="count"
                        name="Số đơn"
                        stroke="#10B981"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 7 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState text="Chưa có dữ liệu sản lượng." />
              )}
            </Panel>

            <Panel
              title="Đơn hàng theo trạng thái"
              subtitle="Phân bổ trạng thái vận hành."
            >
              {loading ? (
                <EmptyState text="Đang tải biểu đồ..." />
              ) : shipmentStatusData.length ? (
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={shipmentStatusData}
                      margin={{ left: 0, right: 16, top: 10, bottom: 10 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="name"
                        tick={{ fontSize: 11 }}
                        interval={0}
                      />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip content={<ChartTooltip />} />
                      <Legend />
                      <Bar
                        dataKey="value"
                        name="Số lượng"
                        fill="#F59E0B"
                        radius={[10, 10, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              ) : (
                <EmptyState text="Chưa có dữ liệu trạng thái." />
              )}
            </Panel>
          </div>

          <Panel
            title="Recent Orders"
            subtitle="Bảng đơn gần đây (hover rõ ràng)."
            right={
              <span className="text-xs font-semibold text-slate-500">
                {recentOrders.length ? `${recentOrders.length} đơn` : ""}
              </span>
            }
          >
            {loading ? (
              <EmptyState text="Đang tải danh sách..." />
            ) : recentOrders.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="text-left text-slate-500">
                      <th className="py-3 pr-3">Mã</th>
                      <th className="py-3 pr-3">Người gửi</th>
                      <th className="py-3 pr-3">Người nhận</th>
                      <th className="py-3 pr-3">COD</th>
                      <th className="py-3 pr-3">Trạng thái</th>
                      <th className="py-3 text-right">Cập nhật</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentOrders.slice(0, 8).map((o, idx) => (
                      <tr
                        key={o.id || idx}
                        className="group border-t border-slate-100 transition-colors hover:bg-slate-50"
                      >
                        <td className="py-3 pr-3 font-semibold text-slate-900">
                          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-bold text-slate-700 group-hover:bg-white group-hover:ring-1 group-hover:ring-slate-200">
                            {o.tracking_code || o.code || o.id}
                          </span>
                        </td>
                        <td className="py-3 pr-3 text-slate-700">
                          {o.sender_name || o.sender || "-"}
                        </td>
                        <td className="py-3 pr-3 text-slate-700">
                          {o.receiver_name || o.receiver || "-"}
                        </td>
                        <td className="py-3 pr-3 font-semibold text-slate-800">
                          {o.cod_amount != null
                            ? formatVND(o.cod_amount)
                            : o.cod != null
                            ? formatVND(o.cod)
                            : "-"}
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusColor(
                              o.status
                            )}`}
                          >
                            {statusLabel(o.status)}
                          </span>
                        </td>
                        <td className="py-3 text-right text-xs text-slate-500">
                          {o.updated_at
                            ? new Date(o.updated_at).toLocaleString("vi-VN")
                            : "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <EmptyState text="Không có dữ liệu recentOrders." />
            )}
          </Panel>
        </div>

        {/* Right */}
        <div className="space-y-6">
          <Panel
            title="Tỷ trọng trạng thái"
            subtitle="Nhìn nhanh tỷ lệ từng trạng thái."
          >
            {loading ? (
              <EmptyState text="Đang tải biểu đồ..." />
            ) : shipmentStatusData.length ? (
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Tooltip content={<ChartTooltip />} />
                    <Legend />
                    <Pie
                      data={shipmentStatusData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={3}
                      stroke="#ffffff"
                      strokeWidth={2}
                    >
                      {shipmentStatusData.map((_, i) => (
                        <Cell
                          key={i}
                          fill={PIE_COLORS[i % PIE_COLORS.length]}
                        />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <EmptyState text="Chưa có dữ liệu tỷ trọng." />
            )}
          </Panel>

          <Panel
            title="Top tài xế hoạt động"
            subtitle="Xếp hạng theo số chuyến giao."
          >
            {loading ? (
              <EmptyState text="Đang tải danh sách..." />
            ) : topDrivers?.length ? (
              <div className="space-y-2">
                {topDrivers.slice(0, 5).map((d, i) => (
                  <div
                    key={i}
                    className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-extrabold text-slate-700 ring-1 ring-slate-200 group-hover:bg-blue-50">
                        {String(d.name || "T")
                          .slice(0, 1)
                          .toUpperCase()}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900">
                          {d.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          #{i + 1} trong bảng xếp hạng
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-extrabold text-blue-700">
                        {Number(d.deliveries || d.count || 0).toLocaleString(
                          "vi-VN"
                        )}
                      </div>
                      <div className="text-xs text-slate-500">chuyến</div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState text="Chưa có dữ liệu topDrivers." />
            )}
          </Panel>
        </div>
      </div>
    </div>
  );
}
