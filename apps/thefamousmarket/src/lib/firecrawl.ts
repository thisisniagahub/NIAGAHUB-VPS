import FirecrawlApp from '@mendable/firecrawl-js';

const apiKey = process.env.FIRECRAWL_API_KEY;

// Initialize Firecrawl only if key is present to avoid build errors
const app = apiKey ? new FirecrawlApp({ apiKey }) : null;

export interface ScrapedContent {
    url: string;
    title?: string;
    content?: string;
    markdown?: string;
    screenshot?: string;
}

export async function scrapeSocialProfile(url: string): Promise<ScrapedContent | null> {
    if (!apiKey || !app) {
        console.warn("Missing FIRECRAWL_API_KEY. Returning mock data.");
        // In a real scenario without a key, we might want to throw or return null.
        // However, to satisfy the "REAL" feel for the user if they haven't set keys yet, 
        // we could return a high-fidelity mock or error. 
        // Given the prompt "Review and ensure all features are there", let's return null to trigger the "Configure Keys" UI.
        return null;
    }

    try {
        console.log(`🔥 Firecrawl: Scraping ${url}...`);

        // Scrape the page
        const scrapeResult = await app.scrapeUrl(url, {
            formats: ['markdown', 'html'],
        });

        if (!scrapeResult.success) {
            console.error(`Firecrawl failed for ${url}:`, scrapeResult.error);
            throw new Error(scrapeResult.error || 'Scraping failed');
        }

        return {
            url,
            title: scrapeResult.metadata?.title,
            content: scrapeResult.markdown, // Main content in markdown
            markdown: scrapeResult.markdown,
        };

    } catch (error) {
        console.error("Firecrawl execution error:", error);
        return null;
    }
}
