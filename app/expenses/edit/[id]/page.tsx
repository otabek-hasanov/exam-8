"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function EditExpensePage() {
    const router = useRouter();
    const { id } = useParams();

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("Ovqatlanish");
    const [date, setDate] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function getExpense() {
            const res = await fetch(`/api/expenses/${id}`);
            if (res.ok) {
                const data = await res.json();
                setTitle(data.title);
                setAmount(String(data.amount));
                setCategory(data.category);
                setDate(data.date);
            }
        }
        if (id) getExpense();
    }, [id]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setLoading(true);

        const res = await fetch(`/api/expenses/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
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
            alert("Yangilashda xatolik yuz berdi!");
        }
    }

    return (
        <div className="max-w-2xl mx-auto mt-10 bg-white p-8 rounded-xl border border-gray-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
                <Link href="/expenses" className="text-sm text-gray-500 hover:text-gray-800">
                    <svg xmlns="http://w3.org"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="m15 18-6-6 6-6" />
                    </svg>
                </Link>
                <h1 className="text-2xl font-bold text-gray-800">Xarajatni tahrirlash</h1>
                
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Nomi</label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500"
                        required
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Summasi (so'm)</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategoriya</label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full border border-gray-300 p-3 rounded-lg bg-white focus:outline-none focus:border-blue-500"
                        >
                            <option value="Ovqatlanish">Ovqatlanish</option>
                            <option value="Ta'lim">Ta'lim</option>
                            <option value="Avto-Transport">Avto-Transport</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Sana</label>
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:border-blue-500"
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-2 bg-blue-600 text-white font-medium py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-blue-400"
                >
                    {loading ? "Yangilanmoqda..." : "Saqlash"}
                </button>
            </form>
        </div>
    );
}
