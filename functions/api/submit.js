export async function onRequestPost(context) {
    const { request, env } = context;
    const { content } = await request.json();
    
    if (!content) {
        return new Response(JSON.stringify({ success: false, msg: '内容不能为空' }), {
            headers: { 'Content-Type': 'application/json' }
        });
    }

    try {
        // 插入数据到 D1
        await env.DB.prepare('INSERT INTO posts (content) VALUES (?)').bind(content).run();
        return new Response(JSON.stringify({ success: true }), {
            headers: { 'Content-Type': 'application/json' }
        });
    } catch (err) {
        return new Response(JSON.stringify({ success: false, msg: err.message }), {
            headers: { 'Content-Type': 'application/json' }
        });
    }
}