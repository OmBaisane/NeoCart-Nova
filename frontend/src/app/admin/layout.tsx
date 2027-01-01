"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Logo } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import {
  SquaresFourIcon,
  PackageIcon,
  ShoppingBagIcon,
  UsersIcon,
  StorefrontIcon,
  ShieldCheckIcon,
  SignOutIcon,
  CircleNotchIcon,
  CaretRightIcon,
  ListIcon,
  XIcon,
  TagIcon,
} from "@phosphor-icons/react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile drawer upon route transitions
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Enforce administrative privileges
  useEffect(() => {
    if (!isLoading) {
      if (!user) {
        router.push("/login");
      } else if (user.role !== "admin") {
        router.push("/");
      }
    }
  }, [user, isLoading, router]);

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-900 text-white">
        <CircleNotchIcon
          className="h-8 w-8 animate-spin text-cyan-400"
          aria-hidden="true"
        />
        <p className="text-xs font-semibold text-slate-400">
          Verifying administrative privileges...
        </p>
      </div>
    );
  }

  const navLinks = [
    {
      name: "Overview",
      href: "/admin",
      icon: SquaresFourIcon,
      active: pathname === "/admin",
    },
    {
      name: "Products Catalog",
      href: "/admin/products",
      icon: PackageIcon,
      active: pathname.startsWith("/admin/products"),
    },
    {
      name: "Categories",
      href: "/admin/categories",
      icon: TagIcon,
      active: pathname.startsWith("/admin/categories"),
    },
    {
      name: "Customer Orders",
      href: "/admin/orders",
      icon: ShoppingBagIcon,
      active: pathname.startsWith("/admin/orders"),
    },
    {
      name: "User Directory",
      href: "/admin/users",
      icon: UsersIcon,
      active: pathname.startsWith("/admin/users"),
    },
  ];

  const handleLogout = async () => {
    await logout();
    router.push("/");
  };

  return (
    <div className="flex min-h-screen bg-slate-100/70 transition-colors duration-200 dark:bg-slate-950">
      {/* Desktop Sidebar */}
      <aside
        aria-label="Admin Desktop Navigation"
        className="hidden w-64 shrink-0 flex-col justify-between border-r border-slate-200 bg-white transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900 md:flex"
      >
        <div className="space-y-6 p-4">
          <div className="flex items-center gap-3 border-b border-slate-100 px-2 pb-4 dark:border-slate-800">
            <Logo size="sm" />
            <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-blue dark:bg-blue-950/60 dark:text-cyan-400">
              Admin
            </span>
          </div>

          <nav aria-label="Admin Navigation Links" className="space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                    link.active
                      ? "bg-blue-50 text-brand-blue dark:bg-blue-950/50 dark:text-cyan-400"
                      : "text-slate-600 hover:bg-slate-50 hover:text-brand-charcoal dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{link.name}</span>
                  </div>
                  {link.active && (
                    <CaretRightIcon
                      className="h-3.5 w-3.5"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-2 border-t border-slate-100 p-4 dark:border-slate-800">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <StorefrontIcon
              className="h-4 w-4 text-slate-500 dark:text-slate-400"
              aria-hidden="true"
            />
            <span>Storefront View</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <SignOutIcon className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 flex md:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin navigation drawer"
        >
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div
            id="admin-mobile-drawer"
            className="relative flex w-4/5 max-w-xs flex-1 flex-col justify-between bg-white p-4 shadow-2xl sm:p-5 dark:bg-slate-900"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <Logo size="sm" />
                  <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-brand-blue dark:bg-blue-950/60 dark:text-cyan-400">
                    Admin
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  aria-label="Close navigation drawer"
                >
                  <XIcon className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile Admin Links" className="space-y-1.5">
                {navLinks.map((link) => {
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-bold transition ${
                        link.active
                          ? "bg-blue-50 text-brand-blue dark:bg-blue-950/50 dark:text-cyan-400"
                          : "text-slate-600 hover:bg-slate-50 hover:text-brand-charcoal dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                        <span>{link.name}</span>
                      </div>
                      {link.active && (
                        <CaretRightIcon
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <StorefrontIcon
                  className="h-4 w-4 text-slate-500 dark:text-slate-400"
                  aria-hidden="true"
                />
                <span>Storefront View</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/40"
              >
                <SignOutIcon className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Administrative Container */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Admin Top Header Bar */}
        <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-3 backdrop-blur-md transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="shrink-0 rounded-lg p-1.5 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
              aria-label="Open administrative navigation drawer"
              aria-expanded={mobileMenuOpen}
              aria-controls="admin-mobile-drawer"
            >
              <ListIcon className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
              <ShieldCheckIcon
                className="h-4 w-4 shrink-0 text-brand-blue dark:text-cyan-400"
                aria-hidden="true"
              />
              <span className="truncate text-xs font-bold tracking-tight text-slate-800 dark:text-white">
                Admin Control Center
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2.5">
            <ThemeToggle />

            <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-800 shadow-2xs sm:gap-2 sm:px-3 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <div
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue text-[10px] font-bold uppercase text-white dark:bg-cyan-600"
                aria-hidden="true"
              >
                {user.name.charAt(0)}
              </div>
              <span className="hidden max-w-32 truncate sm:inline">
                {user.name}
              </span>
            </div>
          </div>
        </header>

        {/* Content View Area */}
        <div className="flex-1 overflow-x-hidden p-3.5 sm:p-6 lg:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}
