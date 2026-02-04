import { NextResponse } from 'next/server';
import { scrapeSocialProfile } from '@/lib/firecrawl';
import { analyzeContent } from '@/lib/gemini';

export async function POST(req: Request) {
    try {
        const { url, platform } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // 1. Scrape "Real" Data via Firecrawl
        const scrapedData = await scrapeSocialProfile(url);

        if (!scrapedData || !scrapedData.content) {
            // Fallback for "Plugin" feel if keys are missing or scrape fails, 
            // but we want to show we TRIED to get real data.
            return NextResponse.json({
                error: 'Failed to retrieve real data. Please check Firecrawl API key.',
                mock: true // Client can choose to show mock if real fails
            }, { status: 500 });
        }

        // 2. Analyze with Gemini 2.0
        const analysis = await analyzeContent(scrapedData.content, platform || 'tiktok');

        if (!analysis) {
            return NextResponse.json({ error: 'AI Analysis failed' }, { status: 500 });
        }

        return NextResponse.json({
            success: true,
            data: {
                scraped: {
                    title: scrapedData.title,
                    url: scrapedData.url,
                },
                analysis
            }
        });

    } catch (error) {
        console.error('Research API Error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
