"use client";
import { useRouter } from "next/navigation";

export default function DeleteButton({ id }: { id: string }) {
    const router = useRouter();

    async function deleteExpense() {
        await fetch(`/api/expenses/${id}`, { method: "DELETE" });
        router.refresh();
    }

    return (
        <button onClick={deleteExpense} className="border px-3 py-1 rounded">
            Delete
        </button>
    );
}
