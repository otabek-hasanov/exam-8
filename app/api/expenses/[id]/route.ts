import { expenses } from "../../data"

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const data = expenses.find(expense => expense.id == id)
    if (!data) {
        return Response.json({
            error: true,
            message: "Xarajat ma'lumotlari topilmadi"
        }, { status: 404 })
    }
    return Response.json(data)
}

export async function DELETE(request: Request, { params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const index = expenses.findIndex((p) => p.id === id)

    if (index === -1) {
        return Response.json({ error: true, message: "Xarajat topilmadi" }, { status: 404 })
    }

    expenses.splice(index, 1)

    return Response.json({ error: true, message: "Xarajat o'chirildi" })
}

export async function PUT(request: Request, { params }: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const body = await request.json()
    const index = expenses.findIndex((p) => p.id === id)

    if (index === -1) {
        return Response.json({ message: "Xarajat topilmadi" }, { status: 404 })
    }

    expenses[index] = { ...expenses[index], ...body }

    return Response.json(expenses[index])
}
