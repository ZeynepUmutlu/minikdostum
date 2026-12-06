/* MinikDostum - Admin panelinde (admin.html) güncellenen ürün fiyatlarını
   ana sayfa ve detay sayfasında göstermek için ortak betik.
   Admin paneli fiyatları tarayıcının localStorage alanında "md_urunler" anahtarıyla saklar. */
(function () {
    "use strict";

    var URUN_KEY = "md_urunler";

    /* Admin panelindeki ürün adı -> detail.html?id=... kimliği */
    var AD_ID = {
        "kuzu etli köpek maması": "kuzu-etli-mama",
        "somonlu kedi maması": "somonlu-kedi-mamasi",
        "topaklanan kedi kumu": "dogal-kedi-kumu",
        "cam fanus & su seti": "cam-fanus-seti",
        "pul & granül balık yemi": "balik-yemi",
        "kuş kafesi & tünek seti": "kus-kafesi-seti",
        "akıllı mama kabı": "akilli-mama-kabi",
        "doğal ödül bisküvisi": "odul-biskuvisi",
        "tüy bakım şampuanı": "vip-kuafor-bakimi",
        "yavru dostu kuru mama": "yavru-kuru-mama",
        "gezdirme tasması seti": "gezdirme-tasmasi",
        "pati & bakım kiti": "saglik-danisma"
    };

    function norm(s) {
        return String(s || "").replace(/\s+/g, " ").trim().toLocaleLowerCase("tr");
    }

    function fiyatlariOku() {
        var adHaritasi = {}, idHaritasi = {};
        try {
            var liste = JSON.parse(localStorage.getItem(URUN_KEY) || "[]");
            if (Array.isArray(liste)) {
                liste.forEach(function (u) {
                    if (!u || !u.ad || !u.fiyat) { return; }
                    var ad = norm(u.ad), fiyat = String(u.fiyat).trim();
                    adHaritasi[ad] = fiyat;
                    if (AD_ID[ad]) { idHaritasi[AD_ID[ad]] = fiyat; }
                });
            }
        } catch (e) { }
        return { ad: adHaritasi, id: idHaritasi };
    }

    function guncelle() {
        var f = fiyatlariOku();

        /* Ana sayfa ve diğer sayfalardaki ürün kartları (öne çıkanlar kaydırıcısı dahil) */
        document.querySelectorAll(".product-item").forEach(function (kart) {
            var adEl = kart.querySelector("h6");
            var fiyatEl = kart.querySelector("h5.text-primary");
            if (!adEl || !fiyatEl) { return; }
            var yeni = f.ad[norm(adEl.textContent)];
            if (yeni && fiyatEl.textContent.trim() !== yeni) { fiyatEl.textContent = yeni; }
        });

        /* Detay sayfası: önce başlığa, bulunamazsa adres satırındaki id değerine göre */
        var baslikEl = document.getElementById("detail-title");
        var detayFiyatEl = document.getElementById("detail-price");
        if (baslikEl && detayFiyatEl) {
            var id = (new URLSearchParams(window.location.search).get("id") || "").trim().toLowerCase();
            var yeniFiyat = f.ad[norm(baslikEl.textContent)] || f.id[id];
            if (yeniFiyat && detayFiyatEl.textContent.trim() !== yeniFiyat) { detayFiyatEl.textContent = yeniFiyat; }
        }
    }

    guncelle();
    document.addEventListener("DOMContentLoaded", guncelle);
    window.addEventListener("load", function () { guncelle(); setTimeout(guncelle, 400); });
    window.addEventListener("storage", function (e) { if (e.key === URUN_KEY) { guncelle(); } });
})();
