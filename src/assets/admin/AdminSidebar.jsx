import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Bike,
  Users,
  CreditCard,
  UserCog,
  PhoneCall,
  ChevronRight,
  Home,
  LogOut,
  Sparkles,
  Settings,
} from "lucide-react";

const navItems = [
  { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/shipments", label: "Quản lý đơn hàng", icon: Package },
  { to: "/admin/drivers", label: "Quản lý tài xế", icon: Bike },
  { to: "/admin/customers", label: "Quản lý khách hàng", icon: Users },
  { to: "/admin/payments", label: "Quản lý thanh toán", icon: CreditCard },
  { to: "/admin/users", label: "Quản lý người dùng", icon: UserCog },
  { to: "/admin/contact", label: "Quản lý liên hệ", icon: PhoneCall },
];

function Item({ to, icon: Icon, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "group relative flex items-center gap-3 rounded-2xl px-3 py-2.5",
          "transition-all duration-200",
          "hover:-translate-y-[1px] hover:bg-white/10",
          "focus:outline-none focus:ring-2 focus:ring-white/15",
          isActive ? "bg-white/12 ring-1 ring-white/15" : "ring-1 ring-white/0",
        ].join(" ")
      }
    >
      {({ isActive }) => (
        <>
          {/* active accent bar */}
          <span
            className={[
              "absolute left-2 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full transition-all duration-200",
              isActive
                ? "bg-gradient-to-b from-indigo-400 to-fuchsia-400"
                : "bg-transparent",
            ].join(" ")}
          />

          {/* icon box */}
          <span
            className={[
              "relative grid h-10 w-10 place-items-center rounded-2xl",
              "ring-1 transition-all duration-200",
              isActive
                ? "bg-white/14 ring-white/18"
                : "bg-white/8 ring-white/10 group-hover:bg-white/14 group-hover:ring-white/18",
            ].join(" ")}
          >
            <Icon className="h-5 w-5 text-white/80 transition group-hover:text-white" />
          </span>

          {/* label */}
          <div className="min-w-0 flex-1">
            <div
              className={[
                "truncate text-sm font-semibold tracking-wide",
                isActive
                  ? "text-white"
                  : "text-white/80 group-hover:text-white",
              ].join(" ")}
            >
              {label}
            </div>
            <div
              className={[
                "mt-0.5 truncate text-[11px]",
                isActive
                  ? "text-white/70"
                  : "text-white/50 group-hover:text-white/70",
              ].join(" ")}
            >
              Nhấn để mở
            </div>
          </div>

          {/* right arrow */}
          <span
            className={[
              "ml-auto grid h-9 w-9 place-items-center rounded-xl",
              "transition-all duration-200",
              isActive
                ? "bg-white/10 text-white/85"
                : "bg-white/0 text-white/0 group-hover:bg-white/10 group-hover:text-white/80",
            ].join(" ")}
          >
            <ChevronRight className="h-4 w-4" />
          </span>

          {/* hover glow */}
          <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-200 group-hover:opacity-100 bg-gradient-to-r from-indigo-500/10 via-fuchsia-500/10 to-sky-500/10" />
        </>
      )}
    </NavLink>
  );
}

export default function AdminSidebar() {
  return (
    <aside className="sticky top-0 h-screen w-[300px] shrink-0 text-white">
      <div className="relative h-full overflow-hidden bg-[#0B1220] ring-1 ring-white/10">
        {/* background glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-fuchsia-500/15 blur-3xl" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(1200px_600px_at_10%_10%,rgba(255,255,255,0.06),transparent_45%),radial-gradient(900px_600px_at_90%_20%,rgba(99,102,241,0.10),transparent_50%),radial-gradient(900px_600px_at_30%_90%,rgba(236,72,153,0.10),transparent_55%)]" />

        {/* header card */}
        <div className="relative px-5 pt-6">
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/6 p-5 shadow-[0_20px_80px_rgba(0,0,0,0.55)]">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-fuchsia-500/20 blur-3xl" />

            <div className="relative">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white/70">
                    Xin chào,
                  </div>
                  <div className="mt-1 text-2xl font-extrabold tracking-tight">
                    Admin
                  </div>
                </div>

                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/8 ring-1 ring-white/10">
                  <Sparkles className="h-5 w-5 text-white/80" />
                </div>
              </div>

              <div className="mt-4 grid gap-2">
                <a
                  href="/"
                  className="group/btn relative flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-indigo-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-indigo-600/45 active:translate-y-0"
                >
                  <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-200 group-hover/btn:opacity-100 bg-indigo-400/25" />
                  <Home className="h-4 w-4" />
                  <span className="relative">Về trang chủ</span>
                </a>

                <a
                  href="/logout"
                  className="group/btn relative flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 px-4 py-2.5 text-sm font-extrabold text-white shadow-lg shadow-rose-500/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-rose-500/40 active:translate-y-0"
                >
                  <span className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-200 group-hover/btn:opacity-100 bg-rose-400/25" />
                  <LogOut className="h-4 w-4" />
                  <span className="relative">Đăng xuất</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* nav */}
        <div className="relative px-4 pt-6 pb-32">
          <div className="mb-3 flex items-center gap-2 px-2 text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/60">
            <Settings className="h-4 w-4" />
            <span>Bảng điều khiển</span>
          </div>

          <div className="space-y-2">
            {navItems.map((it) => (
              <Item key={it.to} to={it.to} icon={it.icon} label={it.label} />
            ))}
          </div>
        </div>

        {/* footer hint */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
            <div className="text-xs font-bold text-white/80">Gợi ý</div>
            <div className="mt-1 text-[12px] leading-relaxed text-white/60">
              Hover item để thấy glow + mũi tên. Active có vạch màu ở bên trái.
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
