export default {
  async fetch(request, env) {
    // 1. Handle CORS (Cross-Origin Resource Sharing)
    // This allows your 100 templates to securely communicate with this worker.
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*", // In production, change "*" to validate against a list of your 100 domain names!
          "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type, Authorization",
        }
      });
    }

    const url = new URL(request.url);

    // 2. Security Check: Only allow requests to the /predictions endpoints
    if (!url.pathname.startsWith("/predictions")) {
      return new Response("Not Found", { status: 404 });
    }

    // 3. Forward the request to Replicate and inject the master API token
    const replicateUrl = `https://api.replicate.com/v1${url.pathname}`;
    const newRequest = new Request(replicateUrl, {
      method: request.method,
      headers: {
        "Authorization": `Token ${env.REPLICATE_API_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: request.method === "POST" ? request.body : null
    });

    const response = await fetch(newRequest);
    
    // 4. Send the response back to your client with CORS headers attached
    const newResponse = new Response(response.body, response);
    newResponse.headers.set("Access-Control-Allow-Origin", "*"); // Change in prod!
    
    return newResponse;
  }
}
