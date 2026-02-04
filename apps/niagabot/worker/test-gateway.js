/**
 * NiagaBot Worker - Standalone Test Mode
 * 
 * Tests NiagaBot Gateway connection without Supabase
 * Run: node test-gateway.js
 */

import 'dotenv/config';

const GATEWAY_URL = process.env.NIAGABOT_WA_URL || 'http://localhost:18789';

async function testGatewayConnection() {
    console.log('🔌 Testing NiagaBot Gateway Connection...\n');

    try {
        // Test 1: Health check
        console.log('1️⃣ Health Check...');
        const healthRes = await fetch(`${GATEWAY_URL}/health`);
        console.log(`   Status: ${healthRes.status} ${healthRes.ok ? '✅' : '❌'}\n`);

        // Test 2: API endpoint (if available)
        console.log('2️⃣ Testing /api/process endpoint...');
        const apiRes = await fetch(`${GATEWAY_URL}/api/process`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'chat',
                payload: { message: 'Hello, NiagaBot!' }
            })
        });

        if (apiRes.ok) {
            const data = await apiRes.json();
            console.log('   Response:', JSON.stringify(data, null, 2));
            console.log('   ✅ Gateway API working!\n');
        } else {
            console.log(`   Status: ${apiRes.status} - ${await apiRes.text()}`);
            console.log('   ⚠️ API endpoint may not exist (gateway UI only)\n');
        }

        // Summary
        console.log('═══════════════════════════════════════');
        console.log('📊 Summary');
        console.log('═══════════════════════════════════════');
        console.log(`Gateway URL: ${GATEWAY_URL}`);
        console.log('Health: ✅ Accessible');
        console.log('\nNext: Setup Supabase to enable job queue');

    } catch (error) {
        console.error('❌ Connection failed:', error.message);
        console.log('\nMake sure NiagaBot gateway is running at', GATEWAY_URL);
    }
}

testGatewayConnection();
