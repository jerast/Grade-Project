"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, Grid3X3, List, Plus, Edit2, Copy, Trash2, X, FolderTree, Upload } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"

const initialCategories = [
  { id: 1, name: "Vestidos", description: "Coleccion de vestidos casuales y elegantes.", productsCount: 18, status: "active" },
  { id: 2, name: "Pantalones", description: "Pantalones de vestir, wide leg y cargo.", productsCount: 14, status: "active" },
  { id: 3, name: "Blusas", description: "Blusas satinadas, clasicas y oversize.", productsCount: 11, status: "active" },
  { id: 4, name: "Chaquetas", description: "Blazers y chaquetas para looks de temporada.", productsCount: 7, status: "active" },
  { id: 5, name: "Faldas", description: "Faldas midi, plisadas y estructuradas.", productsCount: 9, status: "active" },
  { id: 6, name: "Punto", description: "Cardigans y prendas tejidas para capas suaves.", productsCount: 5, status: "low" },
]

const statusConfig = {
  active: { label: "Disponible", className: "bg-[--status-delivered] text-[--status-delivered-text]" },
  low: { label: "Pocas referencias", className: "bg-[--status-processing] text-[--status-processing-text]" },
  empty: { label: "Sin productos", className: "bg-[--status-cancelled] text-[--status-cancelled-text]" },
}

const emptyForm = {
  name: "",
  description: "",
  productsCount: "",
}

function CategoryDrawer({ open, onClose, onSave, editingCategory }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (editingCategory) {
      setForm({
        name: editingCategory.name,
        description: editingCategory.description,
        productsCount: String(editingCategory.productsCount),
      })
      return
    }

    setForm(emptyForm)
  }, [editingCategory, open])

  if (!open) return null

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSave(event) {
    event.preventDefault()

    onSave({
      name: form.name || "Nueva categoria",
      description: form.description || "Categoria sin descripcion.",
      productsCount: Number(form.productsCount || 0),
    })
  }

  return (
    <>
      <div className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-[480px] overflow-y-auto border-l border-border bg-card shadow-xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-6 py-4">
          <h2 className="text-base font-semibold text-foreground">
            {editingCategory ? "Configurar categoria" : "Crear categoria"}
          </h2>
          <button type="button" onClick={onClose} className="rounded-lg p-2 transition-colors hover:bg-muted">
            <X className="h-5 w-5 text-muted-foreground" />
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-8 p-6">
          <section>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Informacion de la categoria</h3>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Nombre</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Ej: Vestidos"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Descripcion</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(event) => updateField("description", event.target.value)}
                  placeholder="Describe esta categoria..."
                  className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-foreground">Productos asociados</label>
                <input
                  type="number"
                  min="0"
                  value={form.productsCount}
                  onChange={(event) => updateField("productsCount", event.target.value)}
                  placeholder="0"
                  className="w-full rounded-lg border border-input bg-background px-4 py-3 text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </section>

          <section>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">Imagen de la categoria</h3>
            <button
              type="button"
              onClick={() => toast.success("Carga de imagen de categoria lista para integrar")}
              className="w-full cursor-pointer rounded-xl border-2 border-dashed border-border p-8 text-center transition-colors hover:border-primary/50"
            >
              <Upload className="mx-auto mb-3 h-8 w-8 text-muted-foreground" />
              <p className="text-sm font-medium text-foreground">Arrastra una imagen aqui</p>
              <p className="mt-1 text-xs text-muted-foreground">o haz clic para seleccionar</p>
            </button>
          </section>

          <div className="sticky bottom-0 flex gap-3 border-t border-border bg-card px-0 py-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-lg border border-border py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 rounded-lg bg-primary py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              {editingCategory ? "Guardar cambios" : "Crear categoria"}
            </button>
          </div>
        </form>
      </div>
    </>
  )
}

export function CategoriesModule() {
  const [categories, setCategories] = useState(initialCategories)
  const [viewMode, setViewMode] = useState("grid")
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [search, setSearch] = useState("")
  const [editingCategory, setEditingCategory] = useState(null)
  const [categoryToDelete, setCategoryToDelete] = useState(null)

  const filteredCategories = useMemo(() => {
    const query = search.trim().toLowerCase()

    return categories.filter((category) => {
      if (!query) return true

      return (
        category.name.toLowerCase().includes(query) ||
        category.description.toLowerCase().includes(query)
      )
    })
  }, [categories, search])

  function openNewCategoryDrawer() {
    setEditingCategory(null)
    setDrawerOpen(true)
  }

  function handleEdit(category) {
    setEditingCategory(category)
    setDrawerOpen(true)
  }

  function handleDuplicate(category) {
    const duplicatedCategory = {
      ...category,
      id: Date.now(),
      name: `${category.name} Copia`,
    }

    setCategories((current) => [duplicatedCategory, ...current])
    toast.success(`Se duplico ${category.name}`)
  }

  function confirmDeleteCategory() {
    if (!categoryToDelete) return

    setCategories((current) => current.filter((category) => category.id !== categoryToDelete.id))
    setCategoryToDelete(null)
    toast.success("Categoria eliminada del listado")
  }

  function handleSaveCategory(payload) {
    const nextStatus =
      payload.productsCount <= 0 ? "empty" : payload.productsCount < 6 ? "low" : "active"

    if (editingCategory) {
      setCategories((current) =>
        current.map((category) =>
          category.id === editingCategory.id
            ? { ...category, ...payload, status: nextStatus }
            : category
        )
      )
      toast.success("Categoria actualizada")
    } else {
      setCategories((current) => [
        {
          id: Date.now(),
          ...payload,
          status: nextStatus,
        },
        ...current,
      ])
      toast.success("Categoria creada")
    }

    setDrawerOpen(false)
    setEditingCategory(null)
  }

  return (
    <div>
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground">Categorias</h1>
          <p className="mt-1 text-muted-foreground">Organiza y configura las categorias de tu catalogo</p>
        </div>
        <button
          type="button"
          onClick={openNewCategoryDrawer}
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 active:scale-[0.97]"
        >
          <Plus className="h-4 w-4" />
          Crear categoria
        </button>
      </div>

      <div className="mb-6 flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Buscar categorias..."
            className="w-full rounded-lg border border-input bg-card py-2.5 pl-11 pr-4 text-foreground transition-all placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        <div className="flex overflow-hidden rounded-lg border border-input">
          <button
            type="button"
            onClick={() => setViewMode("grid")}
            className={cn(
              "p-2.5 transition-colors",
              viewMode === "grid" ? "bg-secondary text-primary" : "bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode("list")}
            className={cn(
              "p-2.5 transition-colors",
              viewMode === "list" ? "bg-secondary text-primary" : "bg-card text-muted-foreground hover:bg-muted"
            )}
          >
            <List className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className={cn(viewMode === "grid" ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" : "space-y-3")}>
        {filteredCategories.map((category) => (
          <div
            key={category.id}
            className={cn(
              "group overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/20 hover:shadow-sm",
              viewMode === "list" && "flex flex-col sm:flex-row"
            )}
          >
            <div className={cn("relative flex items-center justify-center bg-muted", viewMode === "grid" ? "aspect-[4/3]" : "sm:w-48 sm:shrink-0")}>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/15 bg-primary/5 text-primary">
                <FolderTree className="h-7 w-7" strokeWidth={1.7} />
              </div>
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-foreground/0 opacity-0 transition-colors group-hover:bg-foreground/5 group-hover:opacity-100">
                <button type="button" onClick={() => handleEdit(category)} className="rounded-lg bg-card p-2 shadow-md transition-colors hover:bg-muted">
                  <Edit2 className="h-4 w-4 text-foreground" />
                </button>
                <button type="button" onClick={() => handleDuplicate(category)} className="rounded-lg bg-card p-2 shadow-md transition-colors hover:bg-muted">
                  <Copy className="h-4 w-4 text-foreground" />
                </button>
                <button type="button" onClick={() => setCategoryToDelete(category)} className="rounded-lg bg-card p-2 shadow-md transition-colors hover:bg-destructive hover:text-primary-foreground">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 p-3.5">
              <div className="mb-2 flex items-start justify-between gap-3">
                <h3 className="text-sm font-medium text-foreground">{category.name}</h3>
                <span className={cn("rounded-full px-2 py-0.5 text-[11px] font-medium", statusConfig[category.status].className)}>
                  {statusConfig[category.status].label}
                </span>
              </div>

              <p className="min-h-[52px] text-sm leading-5 text-muted-foreground">{category.description}</p>

              <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Productos asociados</p>
                  <p className="mt-1 text-base font-semibold text-foreground">{category.productsCount}</p>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/5 px-2 py-1 text-[11px] font-medium text-primary">
                  Categoria
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="rounded-xl border border-dashed border-border bg-card px-6 py-12 text-center text-sm text-muted-foreground">
          No hay categorias que coincidan con la busqueda actual.
        </div>
      )}

      <CategoryDrawer
        open={drawerOpen}
        onClose={() => {
          setDrawerOpen(false)
          setEditingCategory(null)
        }}
        onSave={handleSaveCategory}
        editingCategory={editingCategory}
      />

      <AlertDialog open={Boolean(categoryToDelete)} onOpenChange={(open) => !open && setCategoryToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Estas seguro de eliminar la categoria?</AlertDialogTitle>
            <AlertDialogDescription>
              {categoryToDelete
                ? `Se eliminara "${categoryToDelete.name}" del listado actual.`
                : "Esta accion eliminara la categoria seleccionada."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDeleteCategory}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
