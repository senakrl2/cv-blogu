# Sena Nur Karalı · Kişisel Site (okul ödevi)

Sosyal Hizmet öğrencisi, İstanbul Sabahattin Zaim Üniversitesi. Tema: Defter (çizgili kâğıt, post-it, fosforlu kalem).

`index.html` dosyasına çift tıkla, site açılır. Açılışta kalem "benim hayatım" yazar (dokununca geçilir).
Telefona uyumlu. Kurulum gerekmez; yalnızca yazı tipleri için internet lazım.

## Dosyalar

| Dosya | Ne |
|---|---|
| `index.html`, `style.css` | Kişisel site (Neden Sosyal Hizmet?, Okul Hayatım, Saha & Gönüllülük, Projelerim, Yeteneklerim, Hedeflerim, Bana Ulaş) |
| `cv/` | Tek sayfa özgeçmiş, "PDF olarak indir" butonlu. Sitedeki "CV" butonu buraya gider. |
| `ortak/` | Sayfa düzeni (`temel.css`) ve davranışlar (`site.js`: menü, giriş animasyonu, form). Silme. |

## Bilgileri değiştirmek

`index.html` ve `cv/index.html` dosyalarını Not Defteri veya VS Code ile aç, şunları gerçekleriyle değiştir:

- **X. sınıf**, **20XX** tarihleri, not ortalaması (X.XX)
- **Lise Adı**, **Dernek / Vakıf Adı**, **Öğrenci Topluluğu Adı**, **Kurum / Şirket Adı**, **Sertifika / Seminer Adı**
- **Ders Adı** yazan yerler, akademik proje örnekleri
- `sena@ornek.com` (formdaki `data-to="..."` dahil), LinkedIn, Instagram

Giriş yazısını değiştirmek için `index.html` içinde `benim hayatım` metnini düzenle.

## Fotoğraf eklemek

Fotoğrafı (`foto.jpg`) `index.html` ile aynı klasöre koy. `SK` yazan kutunun üstündeki yorum satırında yazdığı gibi
`<img ... src="foto.jpg" ...>` satırıyla değiştir. CV için fotoğrafı `cv/` klasörüne koy.
