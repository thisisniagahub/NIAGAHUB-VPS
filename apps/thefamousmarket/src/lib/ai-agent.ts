// AI Research Agent - Powered by Gemini API
// This agent analyzes social media profiles and generates insights

export interface ResearchRequest {
    targetName: string;
    targetHandle?: string;
    platform?: 'tiktok' | 'instagram' | 'youtube' | 'all';
}

export interface AIInsight {
    category: string;
    title: string;
    insight: string;
    priority: number;
    evidence?: string;
}

export interface AIAnalysis {
    profile: {
        name: string;
        handle: string;
        followers: string;
        niche: string;
        summary: string;
    };
    insights: AIInsight[];
    actionPlan: {
        phase: string;
        title: string;
        tasks: string[];
    }[];
    viralPatterns: string[];
    monetizationTips: string[];
    timestamp: Date;
}

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';

export async function analyzeCreator(request: ResearchRequest): Promise<AIAnalysis> {
    if (!GEMINI_API_KEY) {
        console.warn('GEMINI_API_KEY not set - using mock analysis');
        return generateMockAnalysis(request);
    }

    const prompt = `
You are an expert social media analyst and content strategist. Analyze the following content creator and provide actionable insights.

Creator: ${request.targetName}
Handle: ${request.targetHandle || 'Unknown'}
Platform Focus: ${request.platform || 'all'}

Provide your analysis in the following JSON format:
{
  "profile": {
    "name": "${request.targetName}",
    "handle": "${request.targetHandle || ''}",
    "followers": "estimated follower count",
    "niche": "their primary niche",
    "summary": "one paragraph summary of their success story"
  },
  "insights": [
    {
      "category": "content_strategy|growth_hack|monetization|engagement",
      "title": "short title",
      "insight": "detailed insight",
      "priority": 1-10,
      "evidence": "specific example"
    }
  ],
  "actionPlan": [
    {
      "phase": "Week 1-2",
      "title": "phase name",
      "tasks": ["task 1", "task 2", "task 3"]
    }
  ],
  "viralPatterns": ["pattern 1", "pattern 2"],
  "monetizationTips": ["tip 1", "tip 2"]
}

Focus on:
1. What makes their content viral
2. Their posting strategy and timing
3. How they engage with audience
4. Their monetization methods
5. Key lessons others can learn

Return ONLY valid JSON, no other text.
`;

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 2048,
                },
            }),
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.statusText}`);
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (!text) {
            throw new Error('No response from Gemini');
        }

        // Extract JSON from response (handle markdown code blocks)
        const jsonMatch = text.match(/```json\n?([\s\S]*?)\n?```/) || text.match(/\{[\s\S]*\}/);
        const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : text;

        const analysis = JSON.parse(jsonStr);
        return {
            ...analysis,
            timestamp: new Date(),
        };
    } catch (error) {
        console.error('AI Analysis error:', error);
        return generateMockAnalysis(request);
    }
}

function generateMockAnalysis(request: ResearchRequest): AIAnalysis {
    return {
        profile: {
            name: request.targetName,
            handle: request.targetHandle || '@unknown',
            followers: '1M+',
            niche: 'F&B Content',
            summary: `${request.targetName} is a content creator being analyzed. Connect Gemini API for real-time AI analysis.`,
        },
        insights: [
            {
                category: 'content_strategy',
                title: 'AI Agent Ready',
                insight: 'Add GEMINI_API_KEY to environment variables to enable real AI analysis',
                priority: 10,
                evidence: 'Current analysis is mock data',
            },
            {
                category: 'growth_hack',
                title: 'Consistency is Key',
                insight: 'Top creators post 2-3 times daily during growth phase',
                priority: 9,
                evidence: 'Based on general patterns',
            },
            {
                category: 'monetization',
                title: 'Product > Sponsorship',
                insight: 'Building own product creates sustainable income vs one-time sponsorships',
                priority: 8,
                evidence: 'Industry best practice',
            },
        ],
        actionPlan: [
            {
                phase: 'Setup',
                title: 'Enable AI Agent',
                tasks: [
                    'Add GEMINI_API_KEY to Vercel environment',
                    'Configure scraping service API',
                    'Test AI analysis endpoint',
                ],
            },
        ],
        viralPatterns: ['Authenticity', 'Storytelling', 'Trend participation'],
        monetizationTips: ['Build your own product', 'Use affiliate links strategically'],
        timestamp: new Date(),
    };
}

// Quick analysis for specific queries
export async function quickAnalyze(query: string): Promise<string> {
    if (!GEMINI_API_KEY) {
        return 'AI Agent requires GEMINI_API_KEY. Add it to your environment variables.';
    }

    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: query }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 1024,
                },
            }),
        });

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.statusText}`);
        }

        const data = await response.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
    } catch (error) {
        console.error('Quick analyze error:', error);
        return 'Analysis failed. Please try again.';
    }
}
