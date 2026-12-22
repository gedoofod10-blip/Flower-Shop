import { useMemo, useState, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { categories, occasions } from "../data/products";
import { PRICE_RANGES, SORT_OPTIONS, queryProducts, type PriceRangeId, type SortId } from "../lib/catalog";
import { useSeo } from "../hooks/useSeo";
import ProductCard from "../components/ProductCard";
import Modal from "../components/Modal";
import { cn } from "../utils/cn";

interface FilterValues {
  category: string;
  occasion: string;
  price: PriceRangeId;
  stock: boolean;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3.5 py-2 text-sm font-medium transition",
        active ? "bg-forest text-ivory shadow-sm" : "bg-white text-ink/75 ring-1 ring-forest/10 hover:ring-gold",
      )}
    >
      {children}
    </button>
  );
}

function FilterPanel({
  values,
  onChange,
  onReset,
}: {
  values: FilterValues;
  onChange: (patch: Partial<FilterValues>) => void;
  onReset: () => void;
}) {
  return (
    <div className="space-y-8">
      <fieldset className="space-y-3">
        <legend className="mb-3 font-display text-xl font-bold text-forest-deep">القسم</legend>
        <div className="flex flex-wrap gap-2">
          <Chip active={values.category === "all"} onClick={() => onChange({ category: "all" })}>
            الكل
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} active={values.category === c.slug} onClick={() => onChange({ category: c.slug })}>
              {c.nameAr}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-3 font-display text-xl font-bold text-forest-deep">المناسبة</legend>
        <div className="flex flex-wrap gap-2">
          <Chip active={values.occasion === "all"} onClick={() => onChange({ occasion: "all" })}>
            كل المناسبات
          </Chip>
          {occasions.map((o) => (
            <Chip key={o.id} active={values.occasion === o.slug} onClick={() => onChange({ occasion: o.slug })}>
              {o.nameAr}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="mb-3 font-display text-xl font-bold text-forest-deep">السعر</legend>
        <div className="flex flex-col gap-2">
          {PRICE_RANGES.map((r) => (
            <label
              key={r.id}
              className={cn(
                "flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-2.5 text-sm transition",
                values.price === r.id ? "bg-blush text-forest-deep ring-1 ring-gold" : "bg-white ring-1 ring-forest/10 hover:ring-gold/60",
              )}
            >
              <input
                type="radio"
                name="price"
                value={r.id}
                checked={values.price === r.id}
                onChange={() => onChange({ price: r.id })}
                className="accent-forest"
              />
              {r.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-forest/10">
        <span className="text-sm font-semibold text-forest-deep">عرض المنتجات المتاحة فقط</span>
        <input
          type="checkbox"
          checked={values.stock}
          onChange={(e) => onChange({ stock: e.target.checked })}
          className="h-5 w-5 accent-forest"
        />
      </label>

      <button type="button" onClick={onReset} className="btn-outline w-full !py-2.5">
        إعادة ضبط الفلاتر
      </button>
    </div>
  );
}

export default function Shop() {
  useSeo({
    title: "المتجر | بوكيهات ورد طبيعي وصناعي وستان في الدقي – Flower Shop",
    description:
      "تسوق بوكيهات الورد الطبيعي والصناعي والستان والبوكسات في الدقي، الجيزة. ابحث وصفِّ حسب القسم والمناسبة والسعر، واطلب مباشرة عبر WhatsApp.",
    path: "/shop",
  });

  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const q = params.get("q") ?? "";
  const values: FilterValues = {
    category: params.get("category") ?? "all",
    occasion: params.get("occasion") ?? "all",
    price: (params.get("price") as PriceRangeId) ?? "all",
    stock: params.get("stock") === "1",
  };
  const sort = (params.get("sort") as SortId) ?? "featured";

  const update = (patch: Record<string, string | null>) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([k, v]) => {
          if (!v || v === "all" || v === "0") next.delete(k);
          else next.set(k, v);
        });
        return next;
      },
      { replace: true },
    );
  };

  const onFilterChange = (patch: Partial<FilterValues>) => {
    update({
      ...(patch.category !== undefined && { category: patch.category }),
      ...(patch.occasion !== undefined && { occasion: patch.occasion }),
      ...(patch.price !== undefined && { price: patch.price }),
      ...(patch.stock !== undefined && { stock: patch.stock ? "1" : null }),
    });
  };

  const resetFilters = () => setParams(q ? { q } : {}, { replace: true });

  const results = useMemo(
    () =>
      queryProducts({
        q,
        category: values.category,
        occasion: values.occasion,
        price: values.price,
        sort,
        onlyInStock: values.stock,
      }),
    [q, values.category, values.occasion, values.price, values.stock, sort],
  );

  const activeCount =
    (values.category !== "all" ? 1 : 0) +
    (values.occasion !== "all" ? 1 : 0) +
    (values.price !== "all" ? 1 : 0) +
    (values.stock ? 1 : 0);

  const categoryName = categories.find((c) => c.slug === values.category)?.nameAr;
  const occasionName = occasions.find((o) => o.slug === values.occasion)?.nameAr;

  return (
    <>
      <section className="border-b border-gold/20 bg-cream/70">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow">المتجر الإلكتروني</p>
          <h1 className="mt-3 text-4xl font-bold text-forest-deep sm:text-5xl">تشكيلة الورد</h1>
          <p className="mt-4 max-w-2xl text-base leading-8 text-muted">
            ابحث عن المنتج الذي يناسبك، وصفِّه حسب القسم والمناسبة والسعر، ثم اطلب مباشرة عبر WhatsApp.
          </p>
        </div>
      </section>

      <div className="container-x py-10 md:py-14">
        {/* Search + sort */}
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative flex-1">
            <span className="sr-only">ابحث عن منتج</span>
            <Search size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value })}
              placeholder="ابحث باسم المنتج أو الوصف…"
              className="input-luxe ps-11"
            />
          </label>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="btn-outline relative flex-1 md:hidden"
            >
              <SlidersHorizontal size={18} />
              تصفية
              {activeCount > 0 && (
                <span className="absolute -start-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-forest-deep">
                  {activeCount}
                </span>
              )}
            </button>
            <label className="flex-1 md:flex-none">
              <span className="sr-only">ترتيب المنتجات</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
                className="w-full rounded-full border border-forest/15 bg-white px-5 py-3 text-sm font-medium text-forest-deep outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15 md:w-auto"
              >
                {SORT_OPTIONS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[260px_1fr] xl:grid-cols-[300px_1fr]">
          {/* Desktop filters */}
          <aside className="hidden lg:block">
            <div className="sticky top-28 max-h-[calc(100svh-8rem)] overflow-y-auto rounded-3xl bg-white/70 p-6 ring-1 ring-forest/10 no-scrollbar">
              <FilterPanel values={values} onChange={onFilterChange} onReset={resetFilters} />
            </div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted">
                <span className="font-bold text-forest-deep">{results.length}</span> منتج
                {categoryName && <> · {categoryName}</>}
                {occasionName && <> · {occasionName}</>}
              </p>
              {(activeCount > 0 || q) && (
                <div className="flex flex-wrap items-center gap-2">
                  {q && (
                    <button
                      type="button"
                      onClick={() => update({ q: null })}
                      className="inline-flex items-center gap-1.5 rounded-full bg-blush px-3 py-1.5 text-xs font-semibold text-forest-deep"
                    >
                      بحث: {q} <X size={12} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-bold text-gold-deep underline-offset-4 hover:underline"
                  >
                    مسح الفلاتر
                  </button>
                </div>
              )}
            </div>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 xl:grid-cols-3">
                {results.map((p) => (
                  <ProductCard key={p.slug} product={p} />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white p-10 text-center ring-1 ring-forest/10">
                <p className="font-display text-2xl text-forest-deep">لا توجد منتجات مطابقة</p>
                <p className="mt-3 text-sm text-muted">جرّب تغيير كلمات البحث أو إزالة بعض الفلاتر.</p>
                <button type="button" onClick={() => setParams({}, { replace: true })} className="btn-primary mt-6">
                  عرض كل المنتجات
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title="تصفية المنتجات">
        <FilterPanel values={values} onChange={onFilterChange} onReset={resetFilters} />
        <button type="button" onClick={() => setFiltersOpen(false)} className="btn-primary mt-6 w-full">
          عرض {results.length} منتج
        </button>
      </Modal>
    </>
  );
}
