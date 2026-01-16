// 发布帖子
async function submitPost() {
    const content = document.getElementById('content').value.trim();
    if (!content) return alert('内容不能为空！');
    
    try {
        const res = await fetch('/api/submit', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ content })
        });
        const data = await res.json();
        if (data.success) {
            alert('发布成功！');
            document.getElementById('content').value = '';
            getPosts(); // 刷新列表
        } else {
            alert('发布失败：' + data.msg);
        }
    } catch (err) {
        alert('网络错误！');
    }
}

// 获取帖子列表
async function getPosts() {
    try {
        const res = await fetch('/api/getPosts');
        const posts = await res.json();
        const list = document.getElementById('posts-list');
        list.innerHTML = posts.map(post => `
            <div class="post-item">
                <p>${post.content}</p>
                <div class="post-time">${new Date(post.time).toLocaleString()}</div>
            </div>
        `).join('');
    } catch (err) {
        list.innerHTML = '<p>加载失败</p>';
    }
}

// 页面加载时获取帖子
window.onload = getPosts;