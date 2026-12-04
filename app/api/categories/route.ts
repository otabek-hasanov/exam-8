import { categories } from "../data";

export async function GET() {
    return Response.json(categories)
}