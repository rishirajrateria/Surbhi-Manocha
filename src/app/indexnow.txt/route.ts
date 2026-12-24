export const dynamic = "force-dynamic";
export const GET = () => (process.env.INDEXNOW_KEY ? new Response(process.env.INDEXNOW_KEY, { headers: { "Content-Type": "text/plain" } }) : new Response("Not found", { status: 404 }));
