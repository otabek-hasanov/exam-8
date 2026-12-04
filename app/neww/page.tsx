"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "../components/ui";

export default function NewExpensePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Ovqatlanish");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: Date.now(),
        title,
        amount: Number(amount),
        category,
        date,
      }),
    });

    if (res.ok) {
      router.push("/expenses");
      router.refresh();
    } else {
      setLoading(false);
      alert("Xatolik yuz berdi!");
    }
  }

    return (
        <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
            <Link href="/expenses" className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900">
                <ChevronLeft />
                Orqaga
            </Link>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <div className="mb-7">
                    <h1 className="text-2xl font-bold tracking-tight text-slate-900">Yangi xarajat qo&apos;shish</h1>
                    <p className="mt-1 text-sm text-slate-500">Xarajat ma&apos;lumotlarini kiriting</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">Nomi</label>
                        <input
                            type="text"
                            placeholder="Masalan: Tushlik"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="field"
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">Summasi</label>
                            <div className="relative">
                                <input
                                    type="number"
                                    placeholder="50000"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    className="field pr-14!"
                                    required
                                />
                                <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-sm text-slate-400">so&apos;m</span>
                            </div>
                        </div>

                        <div>
                            <label className="mb-1.5 block text-sm font-medium text-slate-700">Kategoriya</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="field"
                            >
                                <option value="Ovqatlanish">Ovqatlanish</option>
                                <option value="Ta'lim">Ta&apos;lim</option>
                                <option value="Avto-Transport">Avto-Transport</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">Sana</label>
                        <input
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="field"
                            required
                        />
                    </div>

                    <div className="mt-2 flex gap-3">
                        <Link
                            href="/expenses"
                            className="grid h-12 flex-1 place-items-center rounded-xl border border-slate-200 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                        >
                            Bekor qilish
                        </Link>
                        <button
                            type="submit"
                            disabled={loading}
                            className="h-12 flex-[2] rounded-xl bg-indigo-600 text-sm font-semibold text-white shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-indigo-400"
                        >
                            {loading ? "Saqlanmoqda..." : "Saqlash"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}
