// Faqat dizayn uchun yordamchilar (backendga aloqasi yo'q)

export const categoryStyles: Record<string, { icon: string; badge: string; dot: string; tile: string }> = {
    Ovqatlanish: {
        icon: "🍽️",
        badge: "bg-amber-50 text-amber-700 ring-amber-200",
        dot: "bg-amber-500",
        tile: "bg-amber-100",
    },
    "Ta'lim": {
        icon: "📚",
        badge: "bg-violet-50 text-violet-700 ring-violet-200",
        dot: "bg-violet-500",
        tile: "bg-violet-100",
    },
    "Avto-Transport": {
        icon: "🚗",
        badge: "bg-sky-50 text-sky-700 ring-sky-200",
        dot: "bg-sky-500",
        tile: "bg-sky-100",
    },
};

const fallback = {
    icon: "💳",
    badge: "bg-slate-50 text-slate-700 ring-slate-200",
    dot: "bg-slate-500",
    tile: "bg-slate-100",
};

export function getCategoryStyle(category: string) {
    return categoryStyles[category] ?? fallback;
}

export function formatAmount(amount: number) {
    return String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

export function formatDate(date: string) {
    if (!date) return "";
    const [y, m, d] = date.split("-");
    if (!y || !m || !d) return date;
    return `${d}.${m}.${y}`;
}

export function CategoryBadge({ category }: { category: string }) {
    const s = getCategoryStyle(category);
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${s.badge}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />
            {category}
        </span>
    );
}

export function ChevronLeft({ className = "h-4 w-4" }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m15 18-6-6 6-6" />
        </svg>
    );
}

export function ChevronRight({ className = "h-4 w-4" }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m9 18 6-6-6-6" />
        </svg>
    );
}
