import { categories, expenses } from "../data";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url) 
    const title = searchParams.get("title") || ""
    const category = searchParams.get("category") || ""
    const min = Number(searchParams.get("min")) || 0
    const max = Number(searchParams.get("max")) || Infinity
    const page = Number(searchParams.get("page")) || 1;
    const limit = 8;

    const filteredExpenses = expenses.filter(expense => {
        const searchMatched = expense.title.toLowerCase().includes(title.toLowerCase())
        const amountMatched = expense.amount>= min && expense.amount <= max
        const categoryMatched = !category || expense.category.toLowerCase() === category.toLowerCase()

        return searchMatched && amountMatched && categoryMatched
    })

     const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedExpensess = filteredExpenses.slice(start, end)
    const totalPages = Math.ceil(filteredExpenses.length / limit)

    return Response.json({
        expenses: paginatedExpensess,
        total: totalPages
    })
}




export async function POST(request: Request) {
    const body = await request.json()

    expenses.push(body)

    return Response.json({
        message: "Xarajat qo'shildi",
        code: 201
    })
}
