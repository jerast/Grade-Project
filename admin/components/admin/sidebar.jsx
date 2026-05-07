"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { cn } from "@/lib/utils"
import {
  Grid3X3,
  FolderTree,
  ShoppingBag,
  Users,
  Tag,
  SlidersHorizontal,
  Menu,
  X,
  LogOut,
  ChevronDown,
} from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { AuraLogo } from "./aura-logo"
import { useAuth } from "@/hooks/use-auth"

const menuItems = [
  { name: "Productos", href: "/", icon: Grid3X3 },
  { name: "Categorias", href: "/categories", icon: FolderTree },
  { name: "Pedidos", href: "/orders", icon: ShoppingBag },
  { name: "Clientes", href: "/customers", icon: Users },
  { name: "Descuentos", href: "/discounts", icon: Tag },
  { name: "Configuracion", href: "/settings", icon: SlidersHorizontal },
]

export function Sidebar() {
  const router = useRouter()
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)
  const userMenuRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(event) {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  function handleLogout() {
    logout()
    setUserMenuOpen(false)
    setMobileOpen(false)
    router.replace("/login")
  }

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="fixed top-4 left-4 z-50 rounded-md border border-border bg-card p-2 lg:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-4 w-4 text-foreground" />
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/10 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed top-0 left-0 z-50 flex h-screen w-56 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 ease-out",
          "lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 rounded-md p-1 hover:bg-muted lg:hidden"
          aria-label="Cerrar menu"
        >
          <X className="h-4 w-4 text-muted-foreground" />
        </button>

        <div className="border-b border-border px-5 py-6">
          <AuraLogo className="h-auto w-28 text-primary" />
          <span className="mt-2 block text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            Admin
          </span>
        </div>

        <nav className="flex-1 px-3 py-4">
          <ul className="space-y-0.5">
            {menuItems.map((item) => {
              const isActive = pathname === item.href

              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-2.5 rounded-md px-3 py-2.5 text-sm transition-all duration-150",
                      isActive
                        ? "bg-accent font-medium text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                  >
                    <item.icon
                      className={cn("h-4 w-4 shrink-0", isActive ? "text-primary" : "text-muted-foreground")}
                      strokeWidth={1.5}
                    />
                    {item.name}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="relative border-t border-sidebar-border p-3" ref={userMenuRef}>
          <button
            onClick={() => setUserMenuOpen((current) => !current)}
            className="flex w-full items-center gap-2.5 rounded-md px-2 py-2 transition-colors hover:bg-muted"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10 text-[11px] font-semibold text-primary">
              {user?.initials || "AD"}
            </div>
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-xs font-medium text-foreground">{user?.name || "Administrador"}</p>
              <p className="truncate text-[10px] text-muted-foreground">{user?.email || "admin@gmail.com"}</p>
            </div>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform",
                userMenuOpen && "rotate-180"
              )}
            />
          </button>

          {userMenuOpen && (
            <div className="absolute bottom-full left-3 right-3 mb-1 overflow-hidden rounded-md border border-border bg-card shadow-lg">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-3 py-2.5 text-sm text-foreground transition-colors hover:bg-muted"
              >
                <LogOut className="h-4 w-4 text-muted-foreground" />
                Cerrar sesion
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
