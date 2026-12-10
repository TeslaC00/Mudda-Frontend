import {
  Home,
  User,
  Map,
} from "lucide-react";
import ProfileMiniCard from "./profile-mini-card";

export default function LeftSidebar() {
  return (
    <aside className="hidden md:flex col-span-3 flex-col sticky top-0 h-screen py-6 overflow-y-auto">
      {/* 1. Branding */}
      <div className="px-4 mb-8 flex items-center gap-2 text-blue-700">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
          M
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-900">
          Mudda
        </span>
      </div>

      {/* 2. Navigation List */}
      <nav className="flex-1 space-y-1 px-4">
        <NavItem icon={<Home size={20} />} text="Feed" active />
        <NavItem icon={<Map size={20} />} text="Explore Map" />
        <NavItem icon={<User size={20} />} text="Profile" />
      </nav>

      <div className="mt-4 px-4">
        <ProfileMiniCard />
      </div>
    </aside>
  );
}

function NavItem({ icon, text, active }: any) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 rounded-xl cursor-pointer transition group ${active
        ? "bg-white shadow-sm text-blue-700 font-bold"
        : "text-slate-600 hover:bg-white hover:shadow-sm hover:text-slate-900"
        }`}
    >
      <div className="flex items-center gap-3">
        <span
          className={
            active
              ? "text-blue-600"
              : "text-slate-400 group-hover:text-slate-600"
          }
        >
          {icon}
        </span>
        <span>{text}</span>
      </div>
    </div>
  );
}
