// scripts/test-webhook.mjs
// Run with: node scripts/test-webhook.mjs

const WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbwnwjN8sV3En9GiYhtkokFmu14N4BUzGD5GLMcJW2TQbVTePBWLusdue5vd22AqeHBN/exec';

async function testPost() {
  console.log('\n=== TEST 1: POST with redirect:manual ===');
  const bodyData = JSON.stringify({
    email: 'terminal-test@lumiq.ai',
    timestamp: new Date().toISOString(),
    source: 'terminal-test',
  });

  let response;
  try {
    response = await fetch(WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: bodyData,
      redirect: 'manual',
    });
  } catch (err) {
    console.error('Initial fetch threw:', err.message);
    return;
  }

  console.log('Initial Status:', response.status);
  console.log('Location header:', response.headers.get('location'));

  if ([301, 302, 303, 307, 308].includes(response.status)) {
    const redirectUrl = response.headers.get('location');
    console.log('\n=== Following redirect manually to:', redirectUrl, '===');
    try {
      response = await fetch(redirectUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: bodyData,
      });
      console.log('Final Status:', response.status, response.statusText);
      const text = await response.text();
      console.log('Final Body:', text);
    } catch (err) {
      console.error('Redirect fetch threw:', err.message);
    }
  } else {
    const text = await response.text();
    console.log('Direct body (no redirect):', text);
  }
}

async function testGet() {
  console.log('\n=== TEST 2: GET findByEmail ===');
  const url = `${WEBHOOK_URL}?action=checkEmail&email=terminal-test%40lumiq.ai`;
  try {
    const res = await fetch(url, { method: 'GET' });
    console.log('GET Status:', res.status);
    const ct = res.headers.get('content-type');
    console.log('Content-Type:', ct);
    const text = await res.text();
    console.log('GET Body (first 300 chars):', text.slice(0, 300));
  } catch (err) {
    console.error('GET threw:', err.message);
  }
}

async function testApiEndpoint() {
  console.log('\n=== TEST 3: Local /api/waitlist POST ===');
  try {
    const res = await fetch('http://localhost:3000/api/waitlist', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'terminal-test@lumiq.ai' }),
    });
    console.log('API Status:', res.status);
    const json = await res.json();
    console.log('API Response:', JSON.stringify(json, null, 2));
  } catch (err) {
    console.error('API call threw:', err.message);
  }
}

(async () => {
  await testPost();
  await testGet();
  await testApiEndpoint();
  console.log('\n=== ALL TESTS COMPLETE ===');
})();
