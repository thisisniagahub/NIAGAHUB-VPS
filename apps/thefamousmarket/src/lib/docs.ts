import fs from 'fs';
import path from 'path';

const DOCS_ROOT = path.resolve(process.cwd(), '../../company');

export interface DocItem {
    name: string;
    path: string;
    type: 'file' | 'dir';
    children?: DocItem[];
}

export function getDocsStructure(dir = DOCS_ROOT): DocItem[] {
    if (!fs.existsSync(dir)) return [];

    const items = fs.readdirSync(dir, { withFileTypes: true });

    return items
        .filter(item => !item.name.startsWith('.'))
        .map(item => {
            const fullPath = path.join(dir, item.name);
            const relativePath = path.relative(DOCS_ROOT, fullPath); // e.g. "01-GETTING-STARTED/README.md"

            if (item.isDirectory()) {
                return {
                    name: item.name,
                    path: relativePath,
                    type: 'dir',
                    children: getDocsStructure(fullPath)
                };
            } else {
                return {
                    name: item.name,
                    path: relativePath,
                    type: 'file'
                };
            }
        });
}

export function getDocContent(slugPath: string[]) {
    const relativePath = slugPath.join(path.sep);
    const fullPath = path.join(DOCS_ROOT, relativePath);

    // Security check to prevent traversing outside DOCS_ROOT
    if (!fullPath.startsWith(DOCS_ROOT)) {
        throw new Error("Invalid path");
    }

    if (!fs.existsSync(fullPath)) return null;
    return fs.readFileSync(fullPath, 'utf-8');
}
