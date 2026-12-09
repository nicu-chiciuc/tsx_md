interface Env {
  ASSETS: { fetch(input: URL): Promise<Response> };
}

// Runs only for a path with no prerendered file, such as a page of the GitHub viewer: it answers
// with the SPA shell, and the router renders that page in the browser.
export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const shell = await env.ASSETS.fetch(new URL("/_shell", request.url));
    return new Response(shell.body, shell);
  },
};
