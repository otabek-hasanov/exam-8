import Link from "next/link";
import DeleteButton from "./DeleteButton";
import { CategoryBadge, ChevronLeft, ChevronRight, formatAmount, formatDate, getCategoryStyle } from "../components/ui";

type Expensess = {
    id: string; // Ma'lumotlaringizda id string ("1", "2") ko'rinishida edi
    title: string;
    amount: number;
    category: string;
    date: string;
}

type ExpensesResponse = {
    expenses: Expensess[]; // Backenddagi kalit nomi bilan bir xil qilindi
    total: number;
}

async function getExpensess(title: string, category: string, min: string, max: string, page: string): Promise<ExpensesResponse> {
    const params = new URLSearchParams()
    if (title) params.append("title", title)
    if (category) params.append("category", category)
    if (min) params.append("min", String(min))
    if (max) params.append("max", String(max))
    if (page) params.append("page", String(page))

    const res = await fetch(`http://localhost:3000/api/expenses?${params.toString()}`, {
        cache: "no-store"
    })
    return res.json()
}

export default async function ExpensessPage({ searchParams }: {
    searchParams: Promise<{
        title?: string;
        category?: string;
        date?: string;
        min?: string;
        max?: string;
        page?: string;
    }>
}) {
    const { title = "", min = "", max = "", category = "", date = "", page = "1" } = await searchParams;

    const data = await getExpensess(title, category, min, max, page);

    const expensess = data.expenses || [];
    const totalPages = data.total || 1;
    const currentPage = Number(page);
    const hasFilters = Boolean(title || min || max || category);


    function PageLink(newPage: number) {
        const params = new URLSearchParams()
        if (title) params.append("title", title)
        if (min) params.append("min", min)
        if (max) params.append("max", max)
        if (category) params.append("category", category)
        if (date) params.append("date", date)
        params.append("page", String(newPage))

        return `/expenses?${params.toString()}`;
    }

    const pageBtn = "grid h-9 min-w-9 place-items-center rounded-lg px-2 text-sm font-medium transition";

    return (
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">

            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Xarajatlar ro&apos;yxati</h1>
                    <p className="mt-1 text-sm text-slate-500">Barcha xarajatlaringizni bir joyda kuzating</p>
                </div>
            </div>

            <form className="mb-6 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[2fr_1fr_1fr_1.3fr_auto]">
                <div className="relative col-span-2 md:col-span-1">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400">
                        <circle cx="11" cy="11" r="7" />
                        <path d="m20 20-3.5-3.5" />
                    </svg>
                    <input name="title" defaultValue={title} placeholder="Nomi bo'yicha qidirish" className="field pl-9!" />
                </div>
                <input name="min" type="number" defaultValue={min} placeholder="Min narx" className="field" />
                <input name="max" type="number" defaultValue={max} placeholder="Max narx" className="field" />

                <select name="category" className="field col-span-2 md:col-span-1" defaultValue={category}>
                    <option value="">Barcha kategoriyalar</option>
                    <option value="Ovqatlanish">Ovqatlanish</option>
                    <option value="Ta'lim">Ta&apos;lim</option>
                    <option value="Avto-Transport">Avto-Transport</option>
                </select>

                <div className="col-span-2 flex gap-2 md:col-span-1">
                    <button type="submit" className="h-11 flex-1 rounded-xl bg-indigo-600 px-5 text-sm font-medium text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700">
                        Qidirish
                    </button>
                    {hasFilters && (
                        <Link href="/expenses" className="grid h-11 place-items-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                            Tozalash
                        </Link>
                    )}
                </div>
            </form>


            {expensess.length === 0 ? (
                <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-2xl">🔍</span>
                    <p className="mt-4 font-semibold text-slate-900">Xarajatlar topilmadi</p>
                    <p className="mt-1 text-sm text-slate-500">Filtrlarni o&apos;zgartirib ko&apos;ring yoki yangi xarajat qo&apos;shing</p>
                    <Link href="/neww" className="mt-5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-indigo-700">
                        + Xarajat qo&apos;shish
                    </Link>
                </div>
            ) : (
                <ul className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                    {expensess.map((expense) => {
                        const s = getCategoryStyle(expense.category);
                        return (
                            <li key={expense.id} className="group flex items-center gap-4 border-b border-slate-100 px-4 py-4 transition last:border-b-0 hover:bg-slate-50/70 sm:px-5">
                                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl ${s.tile}`}>{s.icon}</span>

                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium text-slate-900">{expense.title}</p>
                                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                        <CategoryBadge category={expense.category} />
                                        {expense.date && <span>{formatDate(expense.date)}</span>}
                                    </div>
                                </div>

                                <p className="shrink-0 text-right font-semibold tabular-nums text-slate-900">
                                    {formatAmount(expense.amount)} <span className="text-sm font-normal text-slate-500">so&apos;m</span>
                                </p>

                                <div className="flex shrink-0 gap-1">
                                    <Link
                                        href={`/expenses/edit/${expense.id}`}
                                        title="Tahrirlash"
                                        className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                                            <path d="M12 20h9" />
                                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                                        </svg>
                                    </Link>
                                    <DeleteButton id={expense.id}></DeleteButton>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            )}


            {totalPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-1.5">

                    {currentPage > 1 && (
                        <Link className={`${pageBtn} border border-slate-200 bg-white text-slate-600 hover:bg-slate-50`} href={PageLink(currentPage - 1)}>
                            <ChevronLeft />
                        </Link>
                    )}

                    {Array.from({ length: totalPages }, (_, index) => (
                        <Link
                            key={index}
                            href={PageLink(index + 1)}
                            className={`${pageBtn} ${
                                index + 1 === currentPage
                                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                                    : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                        >
                            {index + 1}
                        </Link>
                    ))}

                    {currentPage < totalPages && (
                        <Link className={`${pageBtn} border border-slate-200 bg-white text-slate-600 hover:bg-slate-50`} href={PageLink(currentPage + 1)}>
                            <ChevronRight />
                        </Link>
                    )}

                </div>
            )}

        </main>
    );
}
