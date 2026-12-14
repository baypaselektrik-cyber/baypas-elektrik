document.addEventListener("DOMContentLoaded", () => {
    // 1. İkon kütüphanesini doğru alt alan adıyla kesilmeden yükle
    const ikonLink = document.createElement("link");
    ikonLink.rel = "stylesheet";
    ikonLink.href = ["https://", "cdnjs.", "cloudflare.", "com", "/ajax/libs/font-awesome/6.5.1/css/all.min.css"].join("");
    document.head.appendChild(ikonLink);

    // 2. WhatsApp linkini kesilmeden oluştur
    const alanAdi = ["https://", "api.", "whatsapp.", "com"].join("");
    const yol = "/send?phone=";
    const telefon = "905379682871";
    const mesaj = encodeURIComponent("Merhaba Tamer Usta, elektrik işi için ulaşıyorum.");
    const whatsappAdresi = alanAdi + yol + telefon + "&text=" + mesaj;

    const waButonlari = document.querySelectorAll(".wa-link");
    waButonlari.forEach(buton => {
        buton.setAttribute("href", whatsappAdresi);
        buton.setAttribute("target", "_blank");
    });
});
