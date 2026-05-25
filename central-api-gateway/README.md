# Central API Gateway

This folder contains the Cloudflare Worker script that will act as the single source of truth for your Replicate API Key across all 100 website clones.

## Why is this here?
When you clone the main website template 100 times, you do not want to embed your `REPLICATE_API_TOKEN` into the frontend code of 100 different websites. 
Instead, all 100 websites will be configured to point to **this single Cloudflare Worker**. 

This worker holds the API Key securely on the backend, and proxies the requests to Replicate. If you ever need to rotate your key, you update it once here, and all 100 sites keep working.

## How to deploy later

When you are ready to deploy this network:

1. Create a new Cloudflare Worker (you can do this right from the Cloudflare Dashboard -> Workers & Pages -> Create Worker).
2. Paste the code from `worker.js` into the browser editor and hit Deploy.
3. In the Worker settings, add an Environment Variable named `REPLICATE_API_TOKEN` and paste your Replicate key.
4. **Important Security Step:** Before launching your 100 sites, edit the `Access-Control-Allow-Origin` headers in the `worker.js` script to only allow requests originating from your 100 specific client domains, instead of `*`. This prevents strangers from using your API quota.

## How to configure your 100 clones

In each of your 100 website clones, set the following environment variable (e.g., in their Cloudflare Pages settings, or Vercel settings):

`VITE_GATEWAY_URL=https://your-worker-name.your-account.workers.dev/predictions`

When this environment variable is present, the website template will automatically bypass its local settings and route all Try-On image generation requests through your Central API Gateway!
