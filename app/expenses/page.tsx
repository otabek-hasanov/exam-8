import Link from "next/link";
import DeleteButton from "./DeleteButton";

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

    return (

        <div className="flex flex-col gap-4 p-4">


            <form className="flex gap-2">
                <input name="title" defaultValue={title} placeholder="Nomi" className="border p-2 rounded-2xl" />
                <input name="min" type="number" defaultValue={min} placeholder="Min narx" className="border p-2 rounded-2xl" />
                <input name="max" type="number" defaultValue={max} placeholder="Max narx" className="border p-2 rounded-2xl" />



                <select name="category" className="border px-4" defaultValue={category}>
                    <option value="">barchasi</option>
                    <option value="Ovqatlanish">Ovqatlanish</option>
                    <option value="Ta'lim">Ta'lim</option>
                    <option value="Avto-Transport">Avto-Transport</option>
                </select>


                <button type="submit" className="border px-4 rounded-2xl">
                    Qidirish
                </button>
            </form>


            {expensess.length === 0 && <p>Xarajatlar topilmadi</p>}

            {expensess.map((expense) => (
                <div key={expense.id} className="border p-4 rounded flex justify-between items-center">

                    <p className="font-semibold">{expense.title}</p>
                    <p>{expense.amount} so'm</p>

                    <div className="flex gap-2">
                        <Link href={`/expenses/edit/${expense.id}`} className="border px-3 py-1 rounded">Edit</Link>
                        <DeleteButton id={expense.id}></DeleteButton>
                    </div>
                </div>
            ))}



            <div className="flex gap-1.5 justify-center">

                {Number(page) > 1 && (
                    <Link className="border px-3 py-1 rounded" href={PageLink(Number(page) - 1)}>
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
                )}

                {Array.from({ length: totalPages }, (_, index) => (
                    <Link
                        key={index}
                        href={PageLink(index + 1)}
                        className="border px-3 py-1 rounded"
                    >
                        {index + 1}
                    </Link>
                ))}
                {Number(page) < totalPages && (
                    <Link className="border px-3 py-1 rounded" href={PageLink(Number(page) + 1)}>
                        <svg
                            xmlns="http://w3.org"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={2}
                            stroke="currentColor"
                            className="w-5 h-5"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                        </svg>
                    </Link>
                )}


            </div>

        </div>
    );
}
