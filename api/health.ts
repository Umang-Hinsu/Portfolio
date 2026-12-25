export default {
  fetch(request: Request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response(null, {
        status: 405,
        headers: { Allow: "GET, HEAD" },
      });
    }

    const headers = { "Cache-Control": "no-store" };
    return request.method === "HEAD"
      ? new Response(null, { headers })
      : Response.json({ status: "ok" }, { headers });
  },
};
