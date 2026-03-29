async function testSheets() {
  const url = "https://script.google.com/macros/s/AKfycbyT80nP68YCSXu9BA86q-4IiFBh0YFh8tN6JMHsVh3dId08YhimN0n1NoTwEKr4Ancs/exec";
  const email = "test-agent@lumiq.ai";
  const source = "debug-script";
  const bodyData = JSON.stringify({ email, timestamp: new Date().toISOString(), source });

  console.log("POSTing to:", url);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: bodyData,
      redirect: "follow",
    });

    console.log("Status:", response.status);
    console.log("Redirected:", response.redirected);
    console.log("URL:", response.url);
    console.log("Headers:", Object.fromEntries(response.headers.entries()));
    
    const text = await response.text();
    console.log("Body:", text);
  } catch (e) {
    console.error("Fetch failed:", e);
  }
}

testSheets();
