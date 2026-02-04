import { getDocsStructure, DocItem } from "@/lib/docs";
import { Folder, FileText } from "lucide-react";
import Link from "next/link";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientText } from "@/components/ui/GradientText";

export default function CompanyDocsIndex() {
    const docs = getDocsStructure();

    const renderItem = (item: DocItem) => {
        return (
            <Link
                key={item.path}
                href={`/admin/company/${item.path}`}
                className="block group"
            >
                <GlassCard className="h-full p-6 hover:border-orange-500/50 transition-colors">
                    <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-xl ${item.type === 'dir' ? 'bg-orange-500/10 text-orange-500' : 'bg-blue-500/10 text-blue-500'}`}>
                            {item.type === 'dir' ? <Folder size={24} /> : <FileText size={24} />}
                        </div>
                        <div>
                            <h3 className="font-semibold text-white group-hover:text-orange-400 transition-colors">
                                {item.name.replace(/^\d+-/, '').replace(/-/g, ' ')}
                            </h3>
                            <p className="text-sm text-white/50 mt-1">
                                {item.type === 'dir' ? 'Folder' : 'Document'}
                            </p>
                        </div>
                    </div>
                </GlassCard>
            </Link>
        );
    };

    return (
        <div className="p-8 space-y-8 max-w-7xl mx-auto">
            <div className="space-y-2">
                <h1 className="text-4xl font-bold">
                    <GradientText>Company Intelligence</GradientText>
                </h1>
                <p className="text-white/60">
                    Strategic documentation, brand assets, and operational playbooks.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {docs.map(renderItem)}
            </div>
        </div>
    );
}
