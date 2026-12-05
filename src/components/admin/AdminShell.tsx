"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Tag,
  Users,
  BookOpen,
  Feather,
  BookMarked,
  Headphones,
  Video,
  Compass,
  MessageSquare,
  MessageCircle,
  Mail,
  Image as ImageIcon,
  Globe,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { signOutAdmin } from "@/features/admin/actions";

const NAV_GROUPS = [
  {
    label: "DASHBOARD",
    items: [{ href: "/admin", label: "Overview", icon: LayoutDashboard }],
  },
  {
    label: "CONTENT MANAGEMENT",
    items: [
      { href: "/admin/blogs", label: "Blogs", icon: FileText },
      { href: "/admin/categories", label: "Categories", icon: FolderOpen },
      { href: "/admin/tags", label: "Tags", icon: Tag },
      { href: "/admin/authors", label: "Authors", icon: Users },
      { href: "/admin/books", label: "Books", icon: BookOpen },
      { href: "/admin/poetry", label: "Poetry", icon: Feather },
      { href: "/admin/stories", label: "Stories", icon: BookMarked },
      { href: "/admin/audiobooks", label: "Audiobooks", icon: Headphones },
      { href: "/admin/videos", label: "Videos", icon: Video },
      { href: "/admin/travels", label: "Travels", icon: Compass },
    ],
  },
  {
    label: "ENGAGEMENT",
    items: [
      { href: "/admin/visitors-book", label: "Visitors’ Book", icon: MessageSquare },
      { href: "/admin/comments", label: "Comments", icon: MessageCircle },
      { href: "/admin/subscribers", label: "Newsletter", icon: Mail },
    ],
  },
  {
    label: "MEDIA & SETTINGS",
    items: [
      { href: "/admin/media", label: "Media Library", icon: ImageIcon },
      { href: "/admin/seo", label: "SEO Settings", icon: Globe },
      { href: "/admin/settings", label: "Website Settings", icon: Settings },
    ],
  },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname() || "/admin";
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const sidebarContent = (
    <div className="flex flex-col h-full bg-white border-r border-[#E8E5DF] font-sans">
      <div className="px-5 py-5 border-b border-[#E8E5DF]">
        <Link href="/admin" className="font-display text-2xl font-semibold text-[#14666B]">
          Mitra Saumitra
        </Link>
        <p className="text-xs text-[#777777] mt-0.5">Editorial CMS</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="px-3 text-[11px] font-semibold tracking-wider text-[#777777] mb-2">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-sm text-sm transition-colors ${
                      active
                        ? "bg-[#14666B] text-white font-medium"
                        : "text-[#242424] hover:bg-[#FAF9F6] hover:text-[#14666B]"
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-none" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-[#E8E5DF] space-y-2">
        <div className="px-3 py-1.5 text-xs text-[#777777] truncate">{userEmail}</div>
        <form action={signOutAdmin}>
          <button
            type="submit"
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-sm text-sm text-[#C2643F] hover:bg-[#C2643F]/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#FAF9F6] text-[#242424] font-sans">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-none sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative w-64 max-w-[80vw] h-full z-10">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E8E5DF] px-4 sm:px-7 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((p) => !p)}
              className="lg:hidden p-1.5 rounded hover:bg-[#FAF9F6]"
              aria-label="Toggle sidebar"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <span className="text-sm text-[#777777] hidden sm:inline">
              Admin Workspace
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14666B] hover:underline"
            >
              <span>View Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1320px] w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
