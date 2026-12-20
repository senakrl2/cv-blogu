// Sena Nur Karalı · kişisel site ortak davranışları

// Yıl
document.querySelectorAll("[data-yil]").forEach(el => (el.textContent = new Date().getFullYear()));

// Mobil menü
const burger = document.querySelector(".burger");
const menu = document.querySelector(".menu");
burger?.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu?.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger?.setAttribute("aria-expanded", "false");
  })
);

// Kaydırınca beliren öğeler
const items = document.querySelectorAll(".sec-title, .fade");
items.forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(
  entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12 }
);
items.forEach(el => io.observe(el));

// Mesaj formu: e-posta uygulamasını hazır mesajla açar (sunucu gerekmez)
const form = document.querySelector(".mail-form");
form?.addEventListener("submit", e => {
  e.preventDefault();
  const to = form.dataset.to;
  const ad = form.querySelector("[name=ad]").value.trim();
  const mesaj = form.querySelector("[name=mesaj]").value.trim();
  const konu = encodeURIComponent("Merhaba Sena" + (ad ? " · " + ad : ""));
  const govde = encodeURIComponent(mesaj + (ad ? "\n\n" + ad : ""));
  window.location.href = `mailto:${to}?subject=${konu}&body=${govde}`;
});


// Giriş animasyonu: yazı tipi yüklenince başlar, ~4.5 sn sonra ya da dokununca kalkar
const intro = document.querySelector(".giris");
if (intro) {
  const bitir = () => {
    if (intro.classList.contains("bitti")) return;
    intro.classList.add("bitti");
    document.body.classList.remove("giris-acik");
    setTimeout(() => intro.remove(), 1000);
  };
  const basla = () => {
    intro.classList.add("basla");
    setTimeout(bitir, 4500);
  };
  const fontHazir = document.fonts ? document.fonts.load('700 80px "Caveat"') : Promise.resolve();
  Promise.race([fontHazir, new Promise(r => setTimeout(r, 1500))]).then(basla, basla);
  intro.addEventListener("click", bitir);
  addEventListener("keydown", bitir, { once: true });
}
