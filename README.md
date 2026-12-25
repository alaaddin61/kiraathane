<h1 align="center">♠ Kıraathane</h1>

<p align="center">Bilgisayara karşı oynanan kahvehane oyunları: Batak, Pişti, Blöf, King, Tavla, 51, Okey, 101, Dost Kazığı ve Dama. Kurulum yok, tarayıcıda açılır.</p>

<p align="center"><a href="https://alaaddin61.github.io/kiraathane/"><b>▶ Hemen oyna</b></a></p>

<p align="center">🚧 Yeni oyunlar ekleniyor.</p>

![Kıraathane oyun seçme ekranı](ekran.png)

## Özellikler

- **Batak:** İhaleli, Koz Maça, Eşli ve Gömmeli modları
- **Pişti:** ikili veya eşli, kaç puanda biteceğini sen belirlersin, kendi rozetleri ve sesli lafları var
- **Blöf:** kartı kapalı at, ne olduğunu söyle; yalanı yakalanan yerdeki bütün kartları alır. Kendi rozetleri ve sesli lafları var
- **King:** altı ceza ve koz, 4 ile 20 el arası; zor botlar görmediği kartları tahmin edip hamleleri dener. Kendi rozetleri ve sesli lafları var
- **Tavla:** tek parti ya da istediğin uzunlukta maç, mars 2 sayı. Bot, kendi kendine on binlerce parti oynayarak öğrendi
- **51:** iki deste, iki joker; düz ya da katlamalı. Botlar çıkmamış kartları sayarak karar verir. Kendi rozetleri ve sesli lafları var
- **Okey:** başlangıç puanını sen seçersin, taşı ıstakada parmakla sürükleyerek dizersin. Göstergeyi gösterme, okey atarak ve yedi çiftle bitirme var. Kendi rozetleri ve sesli lafları var
- **101:** katlamalı ya da katlamasız, tekli ya da eşli. Seri veya çift açılır, yerdeki perlere taş işlenir, yanlış açana ve işleyen taşı atana ceza yazılır. Kendi rozetleri ve sesli lafları var
- **Dost Kazığı:** kartının eşi yerde ya da birinin önündeyse hepsini istediğin rakibe verirsin, cezası en az olan kazanır. Kendi rozetleri ve sesli lafları var
- **Dama:** Türk daması, taşlar ileri ve yana gider, en çok alan hamle zorunlu; oyun sayısını sen seçersin, son hamleyi geri alabilirsin. Kendi rozetleri ve sesli lafları var
- Okey ve 101 yardımlı ya da yardımsız oynanır; yardımsızda ipucu ve işaret yok, perlerini kendin takip edersin. Telefonda ikisi de yan açılır, telefonu yan tutman yeterli
- **Günün Eli:** bütün oyunlarda var; o gün oynayan herkese aynı kartlar ya da zarlar gelir, sonucu paylaşılır
- **Seviyeler:** bütün oyunlar aynı puana yazar; seviye atladıkça yeni masalar ve kart arkaları açılır
- Rozetler ve ara sıra sesli laf atan botlar
- **Üç zorluk** (kolay, orta, zor) ve üç oyun hızı
- El sayısını kendin belirlersin: Batak, 51, 101 ve Dost Kazığı 1 ile 50 el arası
- İstatistikler: kazanma oranı, tutan söz oranı, rekor (yalnızca kendi cihazında saklanır, kodla başka cihaza taşınır)
- Telefona uygulama gibi kurulur, internetsiz de oynanır
- Ayarlar: masa rengi, kart arkası, el dizilimi (yelpaze, iki sıra, düz)
- Kart resimli "Nasıl oynanır?" anlatımı
- İpucu ve son eli görme
- Sayfa kapansa da kaldığın yerden devam
- Gerçek kart sesleri; hareket azaltma ayarına uyum

## Teknoloji

Oyun seçme ekranı `index.html`, Batak `batak.html`, Pişti `pisti.html`, Blöf `blof.html`, King `king.html`, Tavla `tavla.html`, 51 `elli.html`, Okey `okey.html`, 101 `yuzbir.html`, Dost Kazığı `dost.html`, Dama `dama.html` dosyasında. Hepsinin ortak kısmı (kart çizimi, sesler, ayarlar, görünüm) `ortak.js` ve `ortak.css` içinde; Okey ile 101 taşları ve ıstakayı `okey/` klasöründen alır. Resimli kartlar `kartlar/`, sesler `sesler/` klasöründe; sayfa açıldıktan sonra sırayla iniyorlar. `sw.js`, `manifest.webmanifest` ve simgeler telefona kurma ve internetsiz açılma için. Dış kütüphane, sunucu ya da derleme adımı yok. Çalıştırmak için dosyayı tarayıcıda açmak yeterli.

Kart desenleri: [Adrian Kennard](https://www.me.uk/cards/) (CC0). Kart, zar ve pul sesleri: [Kenney](https://kenney.nl/assets/casino-audio) (CC0). Okey ve 101'in taş sesleri: [Freesound](https://freesound.org)'dan gerçek domino taşı kayıtları (329099, 329100, 220839; CC0). Okey ve 101'in taşları bir [taş fotoğrafından](https://commons.wikimedia.org/wiki/File:Rummikub.jpeg) yapıldı (Linuxerist, kamu malı). Bot sesleri yapay, [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) ile üretildi.

---

Geliştiren: [Alaaddin Aksoy](https://github.com/alaaddin61)
