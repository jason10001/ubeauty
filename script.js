// Smooth scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ Momentify 网站已加载完成');
    
    // 添加卡片点击事件
    const cards = document.querySelectorAll('.wallpaper-card');
    cards.forEach((card, index) => {
        card.addEventListener('click', function() {
            console.log(`📱 点击了壁纸: ${this.querySelector('h3').textContent}`);
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });

    // CTA 按钮点击事件
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', function() {
            console.log('🎉 用户点击了下载按钮');
            alert('感谢您的关注！壁纸下载功能即将上线 🚀');
        });
    }

    // Footer 链接
    const footerLinks = document.querySelectorAll('.footer-links a');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            console.log(`🔗 点击了: ${this.textContent}`);
            alert(`${this.textContent}功能开发中...`);
        });
    });

    // 性能优化：图片懒加载
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                }
            });
        });

        document.querySelectorAll('.wallpaper-card').forEach(card => {
            observer.observe(card);
        });
    }
});

// 监听窗口大小变化
window.addEventListener('resize', function() {
    console.log(`📐 窗口大小: ${window.innerWidth}px x ${window.innerHeight}px`);
});
