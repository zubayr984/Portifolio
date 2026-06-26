// Temani o'zgartirish logikasi
function setTheme(themeName) {
    // Body klassini tozalash va yangisini qo'shish
    document.body.className = themeName;
    
    // Tanlangan temani LocalStorage'da saqlash (sahifa yangilanganda ham qoladi)
    localStorage.setItem('dasturProTheme', themeName);
}

// Sahifa yuklanganda saqlangan temani tekshirish
window.onload = () => {
    const savedTheme = localStorage.getItem('dasturProTheme');
    if (savedTheme) {
        document.body.className = savedTheme;
    }
};

// Skroll qilinganda elementlarni silliq paydo qilish (Scroll Reveal Animation)
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Kartalar va Sarlavhalarga boshlang'ich stil berish va obzerverga qo'shish
document.querySelectorAll('.card, .section-title, .social-btn').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(50px)';
    el.style.transition = 'all 0.8s ease-out';
    observer.observe(el);
});