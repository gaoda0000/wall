export async function onRequestGet(context) {
    const { env } = context;
    try {
        // 查询最新的 20 条帖子
        const { results } = await env.DB.prepare('SELECT * FROM posts ORDER BY time DESC LIMIT 20').all();
        return new Response(JSON.stringify(results), {
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify([]), {
            headers: { 'Content-Type': 'application/json' }
        });
    }
}