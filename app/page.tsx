import Link from "next/link";
import { categoryStyles } from "./components/ui";

export default function Home() {
    return (
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-12 sm:px-6 sm:py-16">
            <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-6 py-12 text-white shadow-xl shadow-indigo-600/20 sm:px-12 sm:py-16">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                <div className="pointer-events-none absolute -bottom-20 left-1/3 h-56 w-56 rounded-full bg-violet-400/30 blur-3xl" />

                <div className="relative max-w-xl">
                    <span className="inline-flex items-center rounded-full bg-white/15 px-3 py-1 text-xs font-medium ring-1 ring-inset ring-white/20">
                        Shaxsiy moliya
                    </span>
                    <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
                        Xarajatlaringizni oson nazorat qiling
                    </h1>
                    <p className="mt-4 text-base text-indigo-100 sm:text-lg">
                        Har bir so&apos;mni yozib boring, kategoriyalar bo&apos;yicha filtrlang va pulingiz qayerga ketayotganini aniq biling.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link
                            href="/neww"
                            className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
                        >
                            + Xarajat qo&apos;shish
                        </Link>
                        <Link
                            href="/expenses"
                            className="rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white ring-1 ring-inset ring-white/30 transition hover:bg-white/20"
                        >
                            Ro&apos;yxatni ko&apos;rish →
                        </Link>
                    </div>
                </div>
            </section>

            <section className="mt-12">
                <h2 className="text-lg font-semibold text-slate-900">Kategoriyalar</h2>
                <p className="mt-1 text-sm text-slate-500">Kategoriya bo&apos;yicha xarajatlarni ko&apos;ring</p>

                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {Object.entries(categoryStyles).map(([name, s]) => (
                        <Link
                            key={name}
                            href={`/expenses?category=${encodeURIComponent(name)}`}
                            className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                        >
                            <span className={`grid h-12 w-12 place-items-center rounded-xl text-2xl ${s.tile}`}>{s.icon}</span>
                            <div className="flex-1">
                                <p className="font-semibold text-slate-900">{name}</p>
                                <p className="text-sm text-slate-500">Ko&apos;rish</p>
                            </div>
                            <span className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-slate-500">→</span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    );
}
