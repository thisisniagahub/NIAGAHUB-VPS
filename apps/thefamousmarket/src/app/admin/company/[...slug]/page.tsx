import { getDocContent, getDocsStructure } from "@/lib/docs";
import ReactMarkdown from 'react-markdown';
import { notFound } from "next/navigation";
import { GlassCard } from "@/components/ui/GlassCard";
import { ChevronRight, FileText } from "lucide-react";
import Link from "next/link";

interface Props {
    params: Promise<{
        slug: string[];
    }>;
}

export default async function DocViewPage({ params }: Props) {
    const { slug } = await params;
    const content = getDocContent(slug);

    if (!content) {
        notFound();
    }

    // Simple formatting for breadcrumbs
    const breadcrumbs = slug.map((part, index) => ({
        name: part,
        path: `/admin/company/${slug.slice(0, index + 1).join('/')}`
    }));

    return (
        <div className="flex h-[calc(100vh-4rem)]">
            {/* Sidebar for navigation could actally be here, but for now full width */}

            <div className="flex-1 overflow-auto p-8">
                <div className="max-w-4xl mx-auto space-y-8">
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 text-sm text-white/50 mb-8">
                        <Link href="/admin/company" className="hover:text-white">Docs</Link>
                        {breadcrumbs.map((crumb, i) => (
                            <div key={crumb.path} className="flex items-center gap-2">
                                <ChevronRight size={14} />
                                <Link href={crumb.path} className={i === breadcrumbs.length - 1 ? 'text-orange-500 font-medium' : 'hover:text-white'}>
                                    {crumb.name}
                                </Link>
                            </div>
                        ))}
                    </div>

                    <GlassCard className="p-12 min-h-[500px]">
                        <article className="prose prose-invert prose-orange max-w-none prose-headings:font-bold prose-h1:text-4xl prose-h1:text-white prose-p:text-white/80 prose-li:text-white/80 prose-strong:text-orange-400">
                            <ReactMarkdown>{content}</ReactMarkdown>
                        </article>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
}
