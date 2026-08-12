"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  Banknote,
  CheckCircle2,
  LayoutDashboard,
  Loader2,
  Lock,
  Mail,
  Package,
  Pencil,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Trash2,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { useAdmin } from "@/components/providers/admin-provider";
import { ProductForm, type ProductFormValues } from "@/components/admin/product-form";
import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types";

type Tab = "overview" | "orders" | "products" | "messages" | "settings";
type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";

interface Order {
  id: string;
  customer: string;
  items: number;
  total: number;
  status: OrderStatus;
  date: string;
}

interface Message {
  id: string;
  from: string;
  email: string;
  subject: string;
  body: string;
  unread: boolean;
  date: string;
}

interface Notice {
  type: "success" | "error";
  text: string;
}

const STATUS_STYLES: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: "Pending", className: "bg-amber-400/10 text-amber-300 border-amber-400/20" },
  shipped: { label: "Shipped", className: "bg-sky-400/10 text-sky-300 border-sky-400/20" },
  delivered: { label: "Delivered", className: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20" },
  cancelled: { label: "Cancelled", className: "bg-red-400/10 text-red-300 border-red-400/20" },
};

const WEEK_SALES = [
  { day: "Mon", value: 42 },
  { day: "Tue", value: 58 },
  { day: "Wed", value: 35 },
  { day: "Thu", value: 72 },
  { day: "Fri", value: 49 },
  { day: "Sat", value: 66 },
  { day: "Sun", value: 38 },
];

const MOCK_ORDERS: Order[] = [
  { id: "LS-2481", customer: "Yacine B.", items: 2, total: 24500, status: "delivered", date: "Aug 08" },
  { id: "LS-2480", customer: "Meriem K.", items: 1, total: 9800, status: "shipped", date: "Aug 08" },
  { id: "LS-2479", customer: "Riad H.", items: 3, total: 31250, status: "pending", date: "Aug 07" },
  { id: "LS-2478", customer: "Sofia L.", items: 1, total: 15500, status: "delivered", date: "Aug 06" },
  { id: "LS-2477", customer: "Amine Z.", items: 2, total: 19300, status: "cancelled", date: "Aug 06" },
  { id: "LS-2476", customer: "Nesrine D.", items: 1, total: 12400, status: "shipped", date: "Aug 05" },
  { id: "LS-2475", customer: "Walid M.", items: 4, total: 42800, status: "pending", date: "Aug 05" },
];

const MOCK_MESSAGES: Message[] = [
  {
    id: "m1",
    from: "Anis T.",
    email: "anis@example.dz",
    subject: "Size guide — Mercurial Vapor",
    body: "Hi, does the Vapor run true to size? I'm usually a 43.",
    unread: true,
    date: "Today, 11:42",
  },
  {
    id: "m2",
    from: "Lina R.",
    email: "lina@example.dz",
    subject: "Order LS-2478 tracking",
    body: "Could you share the tracking number for my order please?",
    unread: true,
    date: "Yesterday",
  },
  {
    id: "m3",
    from: "Karim S.",
    email: "karim@example.dz",
    subject: "Restock request — Predator Elite",
    body: "Any idea when the Predator Elite 45s will be back in stock?",
    unread: false,
    date: "Aug 06",
  },
  {
    id: "m4",
    from: "Imane F.",
    email: "imane@example.dz",
    subject: "Wholesale enquiry",
    body: "I run a small football shop in Bab El Oued and would like a wholesale catalog.",
    unread: false,
    date: "Aug 04",
  },
];

const TABS: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "products", label: "Products", icon: Package },
  { id: "messages", label: "Messages", icon: Mail },
  { id: "settings", label: "Settings", icon: Settings },
];

function StatusBadge({ status }: { status: OrderStatus }) {
  const s = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider",
        s.className
      )}
    >
      {s.label}
    </span>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  delta,
  hint,
}: {
  icon: typeof Banknote;
  label: string;
  value: string;
  delta?: string;
  hint?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70 p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-white/40">{label}</p>
          <p className="mt-2 font-display text-3xl font-semibold text-white">{value}</p>
        </div>
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold/10 text-gold-light">
          <Icon className="h-5 w-5" />
        </span>
      </div>
      {delta && (
        <p className="mt-3 flex items-center gap-1 text-[11px] font-medium text-emerald-300">
          <TrendingUp className="h-3 w-3" /> {delta}
        </p>
      )}
      {hint && <p className="mt-3 text-[11px] text-white/35">{hint}</p>}
    </div>
  );
}

function EmptyRow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-3 py-14 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white/30">
        <AlertTriangle className="h-5 w-5" />
      </span>
      <p className="text-sm text-white/40">{label}</p>
    </div>
  );
}

async function readError(res: Response): Promise<Error> {
  let message = `Request failed (${res.status}).`;
  try {
    const data = await res.json();
    if (data?.error) message = data.error;
  } catch {
    // keep default message
  }
  return new Error(message);
}

async function apiCreate(values: ProductFormValues, token: string): Promise<Product> {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-admin-token": token },
    body: JSON.stringify(values),
  });
  if (!res.ok) throw await readError(res);
  return (await res.json()) as Product;
}

async function apiUpdate(id: string, values: ProductFormValues, token: string): Promise<Product> {
  const res = await fetch(`/api/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "x-admin-token": token },
    body: JSON.stringify(values),
  });
  if (!res.ok) throw await readError(res);
  return (await res.json()) as Product;
}

async function apiRemove(id: string, token: string): Promise<void> {
  const res = await fetch(`/api/products/${id}`, {
    method: "DELETE",
    headers: { "x-admin-token": token },
  });
  if (!res.ok) throw await readError(res);
}

function OverviewTab({ products }: { products: Product[] }) {
  const maxSale = Math.max(...WEEK_SALES.map((d) => d.value));
  const revenue = MOCK_ORDERS.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Banknote}
          label="Revenue (week)"
          value={formatPrice(revenue)}
          delta="+18.2% vs last week"
        />
        <StatCard
          icon={ShoppingBag}
          label="Orders"
          value="128"
          delta="+24 this week"
        />
        <StatCard
          icon={Package}
          label="Products"
          value={String(products.length)}
          hint={`${products.filter((p) => p.stock > 0).length} in stock`}
        />
        <StatCard
          icon={Mail}
          label="Messages"
          value={String(MOCK_MESSAGES.filter((m) => m.unread).length)}
          hint="unread"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
              Weekly Sales
            </h3>
            <span className="rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold-light">
              {Math.round((revenue / (7 * 15000)) * 100)}% of target
            </span>
          </div>
          <div className="flex h-44 items-end justify-between gap-3">
            {WEEK_SALES.map((d) => (
              <div key={d.day} className="group flex flex-1 flex-col items-center gap-2">
                <span className="text-[10px] font-semibold text-gold-light opacity-0 transition-opacity group-hover:opacity-100">
                  {d.value}
                </span>
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-gold/70 to-gold-light/40 transition-opacity group-hover:opacity-80"
                  style={{ height: `${(d.value / maxSale) * 100}%` }}
                />
                <span className="text-[10px] uppercase tracking-wider text-white/40">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
          <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-widest text-white">
            Recent Orders
          </h3>
          <ul className="divide-y divide-white/5">
            {MOCK_ORDERS.slice(0, 4).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-3 py-3">
                <div>
                  <p className="text-sm font-medium text-white/85">{o.customer}</p>
                  <p className="text-[11px] text-white/35">
                    {o.id} · {o.date}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-white">{formatPrice(o.total)}</span>
                  <StatusBadge status={o.status} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function OrdersTab() {
  const [filter, setFilter] = useState<OrderStatus | "all">("all");
  const orders = filter === "all" ? MOCK_ORDERS : MOCK_ORDERS.filter((o) => o.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {(["all", "pending", "shipped", "delivered", "cancelled"] as const).map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors",
              filter === f
                ? "border-gold/50 bg-gold/15 text-gold-light"
                : "border-white/10 text-white/50 hover:border-white/25 hover:text-white"
            )}
          >
            {f === "all" ? "All" : STATUS_STYLES[f].label}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-white/35">
                <th className="px-5 py-4 font-semibold">Order</th>
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Items</th>
                <th className="px-5 py-4 font-semibold">Total</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((o) => (
                <tr key={o.id} className="transition-colors hover:bg-white/[0.03]">
                  <td className="px-5 py-4 text-sm font-medium text-white/80">{o.id}</td>
                  <td className="px-5 py-4 text-sm text-white/60">{o.customer}</td>
                  <td className="px-5 py-4 text-sm text-white/60">{o.items}</td>
                  <td className="px-5 py-4 text-sm font-semibold text-white">{formatPrice(o.total)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={o.status} />
                  </td>
                  <td className="px-5 py-4 text-sm text-white/40">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {orders.length === 0 && <EmptyRow label="No orders with this status." />}
      </div>
    </div>
  );
}

function ProductsTab({
  products,
  onChange,
  token,
}: {
  products: Product[];
  onChange: (products: Product[]) => void;
  token: string;
}) {
  const [query, setQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [products, query]);

  const openCreate = useCallback(() => {
    setEditing(null);
    setNotice(null);
    setFormOpen(true);
  }, []);

  const openEdit = useCallback((p: Product) => {
    setEditing(p);
    setNotice(null);
    setFormOpen(true);
  }, []);

  const handleSave = useCallback(
    async (values: ProductFormValues) => {
      setSaving(true);
      setNotice(null);
      try {
        if (editing) {
          const updated = await apiUpdate(editing.id, values, token);
          onChange(products.map((p) => (p.id === editing.id ? updated : p)));
          setNotice({ type: "success", text: `${updated.name} updated.` });
        } else {
          const created = await apiCreate(values, token);
          onChange([created, ...products]);
          setNotice({ type: "success", text: `${created.name} added to the catalog.` });
        }
        setFormOpen(false);
        setEditing(null);
      } catch (err) {
        setNotice({
          type: "error",
          text: err instanceof Error ? err.message : "Something went wrong saving the product.",
        });
      } finally {
        setSaving(false);
      }
    },
    [editing, products, token, onChange]
  );

  const handleDelete = useCallback(
    async (p: Product) => {
      setBusyId(p.id);
      setNotice(null);
      try {
        await apiRemove(p.id, token);
        onChange(products.filter((x) => x.id !== p.id));
        setDeletingId(null);
        setNotice({ type: "success", text: `${p.name} deleted.` });
      } catch (err) {
        setDeletingId(null);
        setNotice({
          type: "error",
          text: err instanceof Error ? err.message : "Something went wrong deleting the product.",
        });
      } finally {
        setBusyId(null);
      }
    },
    [products, token, onChange]
  );

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, brands, categories…"
            className="h-11 w-full rounded-full border border-white/10 bg-ink-950 pl-11 pr-5 text-sm text-white placeholder-white/30 outline-none transition-colors focus:border-gold/50"
            aria-label="Search products"
          />
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-950 transition-colors hover:bg-gold-light"
        >
          <Plus className="h-4 w-4" /> Add product
        </button>
      </div>

      {notice && (
        <p
          className={cn(
            "rounded-xl border px-4 py-2.5 text-xs",
            notice.type === "success"
              ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-300"
              : "border-red-400/20 bg-red-400/10 text-red-300"
          )}
          role="status"
        >
          {notice.text}
        </p>
      )}

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] uppercase tracking-[0.2em] text-white/35">
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">Category</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((p) => {
                const discount = discountPercent(p.price, p.compareAtPrice);
                return (
                  <tr key={p.id} className="transition-colors hover:bg-white/[0.03]">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src={p.images[0]}
                            alt={p.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-white/85">{p.name}</p>
                          <p className="text-[11px] text-white/35">{p.brand}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm capitalize text-white/60">{p.category}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">{formatPrice(p.price)}</span>
                        {discount && <span className="text-[11px] text-gold-light">-{discount}%</span>}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm text-white/60">{p.stock}</td>
                    <td className="px-5 py-4">
                      {p.stock > 0 ? (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" /> Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-red-300">
                          <XCircle className="h-3.5 w-3.5" /> Out of stock
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {deletingId === p.id ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDelete(p)}
                              disabled={busyId === p.id}
                              className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-400/15 px-4 text-[10px] font-semibold uppercase tracking-wider text-red-300 transition-colors hover:bg-red-400/25 disabled:opacity-50"
                            >
                              {busyId === p.id ? (
                                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                              ) : (
                                <Trash2 className="h-3.5 w-3.5" />
                              )}
                              Confirm
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingId(null)}
                              className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-[10px] font-semibold uppercase tracking-wider text-white/60 transition-colors hover:border-white/30 hover:text-white"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => openEdit(p)}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-gold/40 hover:text-gold-light"
                              aria-label={`Edit ${p.name}`}
                            >
                              <Pencil className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setNotice(null);
                                setDeletingId(p.id);
                              }}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/50 transition-colors hover:border-red-400/40 hover:text-red-300"
                              aria-label={`Delete ${p.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && <EmptyRow label={`No products match "${query}".`} />}
      </div>

      <ProductForm
        open={formOpen}
        product={editing}
        saving={saving}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSubmit={handleSave}
      />
    </div>
  );
}

function MessagesTab() {
  const [selected, setSelected] = useState<Message | null>(null);

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
      <div className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-ink-900/70">
        {MOCK_MESSAGES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setSelected(m)}
            className={cn(
              "flex w-full items-start gap-3 px-5 py-4 text-left transition-colors hover:bg-white/[0.04]",
              selected?.id === m.id && "bg-gold/5"
            )}
          >
            <span
              className={cn(
                "mt-1.5 h-2 w-2 shrink-0 rounded-full",
                m.unread ? "bg-gold-light" : "bg-white/15"
              )}
            />
            <span className="min-w-0">
              <span className="flex items-baseline justify-between gap-3">
                <span className="truncate text-sm font-medium text-white/85">{m.from}</span>
                <span className="shrink-0 text-[10px] uppercase tracking-wider text-white/30">
                  {m.date}
                </span>
              </span>
              <span className="block truncate text-xs text-white/50">{m.subject}</span>
            </span>
          </button>
        ))}
      </div>

      <div className="min-h-64 rounded-2xl border border-white/10 bg-ink-900/70 p-6">
        {selected ? (
          <>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              {selected.email}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white">{selected.subject}</h3>
            <p className="mt-4 text-sm leading-relaxed text-white/55">{selected.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                className="h-10 rounded-full bg-white px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-950 transition-colors hover:bg-gold-light"
              >
                Reply
              </button>
              <button
                type="button"
                className="h-10 rounded-full border border-white/15 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:border-white/30 hover:text-white"
              >
                Mark read
              </button>
            </div>
          </>
        ) : (
          <div className="flex h-full min-h-52 flex-col items-center justify-center text-center">
            <Mail className="h-6 w-6 text-white/25" />
            <p className="mt-3 text-sm text-white/40">Select a message to read it.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SettingsTab() {
  const { lock } = useAdmin();
  return (
    <div className="max-w-xl space-y-5">
      <div className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
        <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
          Admin Session
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/45">
          You are signed in for this browser tab only. The session clears when you close the tab —
          use the button below to end it early.
        </p>
        <button
          type="button"
          onClick={lock}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-red-300 transition-colors hover:bg-red-400/20"
        >
          <Lock className="h-3.5 w-3.5" /> Lock dashboard
        </button>
      </div>

      <div className="rounded-2xl border border-white/10 bg-ink-900/70 p-6">
        <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-white">
          Security
        </h3>
        <ul className="mt-3 space-y-2 text-sm text-white/45">
          <li>· Password is read from <code className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-gold-light">NEXT_PUBLIC_ADMIN_PASSWORD</code> (default: <code className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-gold-light">ldldld</code>).</li>
          <li>· Set it in a <code className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-gold-light">.env.local</code> file before shipping.</li>
          <li>· Writes are verified server-side via the <code className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-gold-light">x-admin-token</code> header on each request.</li>
          <li>· Products live in <code className="rounded bg-white/5 px-1.5 py-0.5 text-[11px] text-gold-light">data/products.json</code> — Supabase-ready for later migration.</li>
        </ul>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const { isUnlocked, openWidget, token } = useAdmin();
  const [tab, setTab] = useState<Tab>("overview");
  const [products, setProducts] = useState<Product[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);

  const refreshProducts = useCallback((next: Product[]) => setProducts(next), []);

  useEffect(() => {
    let mounted = true;
    fetch("/api/products", { headers: { "x-admin-token": token } })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("Failed to load products."))))
      .then((data: Product[]) => {
        if (mounted) setProducts(data);
      })
      .catch((err: unknown) => {
        if (mounted) setLoadError(err instanceof Error ? err.message : "Failed to load products.");
      });
    return () => {
      mounted = false;
    };
  }, [token]);

  if (!isUnlocked) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-ink-950 px-5">
        <div className="text-center">
          <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-gold/10 text-gold-light">
            <Lock className="h-7 w-7" />
          </span>
          <h1 className="mt-6 font-display text-2xl font-semibold uppercase tracking-widest text-white sm:text-3xl">
            Restricted Area
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-white/45">
            This dashboard is private. Authenticate to continue.
          </p>
          <button
            type="button"
            onClick={openWidget}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-8 text-xs font-semibold uppercase tracking-[0.25em] text-ink-950 transition-colors hover:bg-gold-light"
          >
            <Lock className="h-4 w-4" /> Enter password
          </button>
        </div>
      </main>
    );
  }

  const activeTab = TABS.find((t) => t.id === tab)!;

  return (
    <main className="min-h-screen bg-ink-950">
      <div className="mx-auto flex w-full max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:py-12">
        <aside className="sticky top-24 hidden h-fit w-60 shrink-0 flex-col rounded-3xl border border-white/10 bg-ink-900/70 p-4 lg:flex">
          <div className="px-3 py-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.4em] text-gold">
              La Sélection
            </p>
            <p className="mt-1 font-display text-lg font-semibold uppercase tracking-wide text-white">
              Admin
            </p>
          </div>
          <nav className="flex flex-1 flex-col gap-1" aria-label="Admin sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  tab === t.id
                    ? "bg-gold/10 text-gold-light"
                    : "text-white/50 hover:bg-white/5 hover:text-white"
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </nav>
          <LogoutButton />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-semibold uppercase tracking-widest text-white sm:text-3xl">
                {activeTab.label}
              </h1>
              <p className="mt-1 text-sm text-white/35">La Sélection — management console</p>
            </div>
            <div className="flex gap-2 lg:hidden">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider transition-colors",
                    tab === t.id
                      ? "border-gold/50 bg-gold/15 text-gold-light"
                      : "border-white/10 text-white/45"
                  )}
                  aria-label={t.label}
                >
                  <t.icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>

          {loadError && (
            <p
              className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-2.5 text-xs text-red-300"
              role="alert"
            >
              {loadError}
            </p>
          )}

          {tab === "overview" && <OverviewTab products={products} />}
          {tab === "orders" && <OrdersTab />}
          {tab === "products" && (
            <ProductsTab products={products} onChange={refreshProducts} token={token} />
          )}
          {tab === "messages" && <MessagesTab />}
          {tab === "settings" && <SettingsTab />}
        </div>
      </div>
    </main>
  );
}

function LogoutButton() {
  const { lock } = useAdmin();
  return (
    <button
      type="button"
      onClick={lock}
      className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-red-300/80 transition-colors hover:bg-red-400/10 hover:text-red-300"
    >
      <Lock className="h-4 w-4" />
      Lock & leave
    </button>
  );
}