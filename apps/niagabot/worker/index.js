/**
 * NiagaBot Worker - Job Processor
 * 
 * Routes ALL AI requests through NiagaBot Gateway (OAuth Google-Antigravity)
 * NO DIRECT API KEYS - uses OAuth flow
 */

import { createClient } from '@supabase/supabase-js';
import Redis from 'ioredis';
import 'dotenv/config';

// ============================================
// CONFIGURATION
// ============================================

const config = {
    supabase: {
        url: process.env.SUPABASE_URL,
        key: process.env.SUPABASE_KEY,
    },
    redis: {
        url: process.env.REDIS_URL || 'redis://localhost:6379',
    },
    // NiagaBot Gateway (OAuth - NO API KEYS)
    niagabot: {
        whatsappUrl: process.env.NIAGABOT_WA_URL || 'http://localhost:18789',
        telegramUrl: process.env.NIAGABOT_TG_URL || 'http://localhost:19001',
    },
    worker: {
        concurrency: parseInt(process.env.WORKER_CONCURRENCY || '5'),
        pollInterval: 1000,
        jobTimeout: parseInt(process.env.JOB_TIMEOUT_MS || '60000'),
    },
};

// ============================================
// CLIENTS
// ============================================

const supabase = createClient(config.supabase.url, config.supabase.key);
const redis = new Redis(config.redis.url);

let isRunning = true;
let activeJobs = 0;

// ============================================
// NIAGABOT GATEWAY CLIENT (OAuth)
// ============================================

/**
 * Send message to NiagaBot Gateway
 * Gateway handles OAuth Google-Antigravity authentication
 */
async function callNiagaBot(channel, action, payload) {
    const gatewayUrl = channel === 'telegram'
        ? config.niagabot.telegramUrl
        : config.niagabot.whatsappUrl;

    const response = await fetch(`${gatewayUrl}/api/process`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload }),
    });

    if (!response.ok) {
        throw new Error(`Gateway error: ${response.statusText}`);
    }

    return response.json();
}

// ============================================
// JOB HANDLERS - ALL via NiagaBot Gateway
// ============================================

const handlers = {
    async research({ query, context, type = 'general' }, channel) {
        return callNiagaBot(channel, 'research', { query, context, type });
    },

    async analyze({ data, prompt }, channel) {
        return callNiagaBot(channel, 'analyze', { data, prompt });
    },

    async chat({ message, history = [], context = {} }, channel) {
        return callNiagaBot(channel, 'chat', { message, history, context });
    },

    async scrape({ url, options = {} }, channel) {
        return callNiagaBot(channel, 'scrape', { url, options });
    },
};

// ============================================
// CORE WORKER LOGIC
// ============================================

async function processJob(job) {
    const { id, app_id, action, payload, channel = 'whatsapp' } = job;
    console.log(`[JOB ${id}] ${action} via ${channel}`);

    try {
        const handler = handlers[action];
        if (!handler) throw new Error(`Unknown action: ${action}`);

        const result = await Promise.race([
            handler(payload, channel),
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error('Timeout')), config.worker.jobTimeout)
            ),
        ]);

        await supabase.rpc('complete_job', { job_id: id, job_result: result });
        console.log(`[JOB ${id}] ✅ Done`);
        return true;
    } catch (error) {
        console.error(`[JOB ${id}] ❌ ${error.message}`);
        await supabase.rpc('complete_job', { job_id: id, job_error: error.message });
        return false;
    }
}

async function workerLoop() {
    console.log(`🚀 Worker started (OAuth via NiagaBot Gateway)`);

    while (isRunning) {
        if (activeJobs >= config.worker.concurrency) {
            await new Promise(r => setTimeout(r, 100));
            continue;
        }

        const { data: jobs } = await supabase.rpc('claim_next_job', {
            worker_id: `w-${process.pid}`,
        });

        if (!jobs?.length) {
            await new Promise(r => setTimeout(r, config.worker.pollInterval));
            continue;
        }

        activeJobs++;
        processJob(jobs[0]).finally(() => activeJobs--);
    }
}

// Shutdown
process.on('SIGINT', async () => {
    isRunning = false;
    while (activeJobs > 0) await new Promise(r => setTimeout(r, 500));
    await redis.quit();
    process.exit(0);
});

workerLoop();
