import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="bg-white border-b border-gray-200 px-6 py-4">
            <div className="max-w-5xl mx-auto flex justify-between items-center">
                <Link href="/" className="text-xl font-bold text-gray-800">
                    Xarajatlar
                </Link>

                <div className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="text-gray-600 hover:text-gray-900 font-medium transition"
                    >
                        Asosiy
                    </Link>
                    <Link
                        href="/expenses"
                        className="text-gray-600 hover:text-gray-900 font-medium transition"
                    >
                        Ro'yxat
                    </Link>
                    <Link
                        href="/neww"
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                    >
                        + Qo'shish
                    </Link>
                </div>
            </div>
        </nav>
    );
}
