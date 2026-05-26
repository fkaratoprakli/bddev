# Ajans Performans Yönetim Modülü — Teknik Şartname

> Bu belge, hâlihazırda bağımsız bir web uygulaması olarak çalışan **Ajans Performans Yönetim Sistemi**'nin işlevselliğinin **başka bir web uygulamasının içine bir modül olarak** entegre edilmesi için hazırlanmıştır. Geliştirme ekibine yön gösterir; teknoloji, kütüphane veya çatı (framework) seçimine bağlı değildir.
>
> **Hedef kitle:** Modülü inşa edecek geliştirme ekibi.
> **Dil:** Türkçe.
> **Kapsam:** İş gereksinimleri, veri yapıları, ekran davranışları, iş kuralları ve kabul kriterleri.

---

## İçindekiler

1. [Modülün Amacı ve Kapsamı](#1-modülün-amacı-ve-kapsamı)
2. [Roller ve Yetkilendirme](#2-roller-ve-yetkilendirme)
3. [Veri Modeli (Sağlanacak Veri)](#3-veri-modeli-sağlanacak-veri)
4. [Veri Kaynağı: İki Mod](#4-veri-kaynağı-iki-mod)
5. [Ekranlar ve Davranışlar](#5-ekranlar-ve-davranışlar)
6. [İş Kuralları](#6-iş-kuralları)
7. [Arayüz, Tasarım ve Erişilebilirlik](#7-arayüz-tasarım-ve-erişilebilirlik)
8. [Performans, Sınırlar ve Veri Hacmi](#8-performans-sınırlar-ve-veri-hacmi)
9. [Güvenlik Beklentileri](#9-güvenlik-beklentileri)
10. [Kabul Kriterleri](#10-kabul-kriterleri)
11. [Ek A — Excel Sayfa Şablonları](#ek-a--excel-sayfa-şablonları)
12. [Ek B — API Veri Şemaları (Örnek)](#ek-b--api-veri-şemaları-örnek)
13. [Ek C — Ekran Yerleşim Taslakları](#ek-c--ekran-yerleşim-taslakları)
14. [Ek D — Terimler Sözlüğü](#ek-d--terimler-sözlüğü)

---

## 1. Modülün Amacı ve Kapsamı

### 1.1 Amaç

Modül, bir canlı yayın platformundaki **ajansların ve onlara bağlı yayıncıların haftalık gelir performansını** görselleştiren, izleyen ve sorgulayan bir veri panelidir. Yöneticiler ve yetkilendirilmiş alt kullanıcılar bu panel üzerinden:

- Her ajansın haftalık toplam gelirini, gelir kırılımını ve ödüllerini görür
- Yayıncıların haftalık performansını sıralı listede inceler
- Aktif, yeni ve TOP yayıncıları ayırt eder
- Belirli bir yayıncının tüm haftalardaki geçmişine ulaşır
- Haftalar arası trendleri grafiklerle izler
- (Yönetici ise) haftalık veri ve ajans bilgisini sisteme alır, alt kullanıcı tanımlar

### 1.2 Kapsam Dahili

- Ajans listeleme, ajans bazlı pano, yayıncı sıralama, yayıncı geçmiş arama
- Haftalık veri ve ajans bilgisinin sisteme alınması (Excel yükleme ve dış API olmak üzere iki mod)
- Rol tabanlı yetki (yönetici / alt kullanıcı)
- Çoklu dil: **Türkçe, İngilizce, Çince**
- Tek bir **responsive arayüz** (masaüstü ve mobil ayrı sürüm yok; ekran genişliğine göre uyarlanır)

### 1.3 Kapsam Dışı

- Ödeme, fatura, gelir-gider muhasebesi işlemleri
- Yayıncı ile doğrudan iletişim (mesaj, çağrı vb.)
- Sosyal medya entegrasyonu, paylaşım
- İçerik moderasyonu, yayın izleme

---

## 2. Roller ve Yetkilendirme

### 2.1 Roller

**Yönetici:**
- Tüm ajansları görüntüler (ülke / ajans kısıtı yoktur)
- Haftalık veri ve ajans bilgi dosyalarını sisteme alır (Excel yükleme veya API tetikleme)
- Alt kullanıcı oluşturur, düzenler, siler
- Sistemdeki tüm haftalık verileri toplu olarak silebilir (geri alınamaz işlem)
- Yönetici hesabı silinemez

**Alt Kullanıcı:**
- Yalnızca kendisine atanmış ajansları görür
- İki kısıt birlikte veya ayrı uygulanabilir:
  - **Ülke kısıtı:** seçilen ülkelerdeki tüm ajanslar
  - **Ajans kısıtı:** açıkça seçilen ajanslar
- Veri yükleme yetkisi **yok**
- Hesap yönetim yetkisi **yok**

### 2.2 Otomatik Yönlendirme Kuralı

Alt kullanıcı **tam olarak 1 ajansa** atanmış ve **ülke kısıtı bulunmuyor** ise giriş sonrası ajans seçim ekranı **atlanır**; doğrudan o ajansın panosuna gidilir.

### 2.3 Oturum

- Giriş hesap adı + parola ile yapılır
- Oturum kullanıcının tarayıcısında yerel olarak saklanır; sayfa kapansa bile oturum korunur
- Oturum bilgisi şunları içerir: hesap, seçili ajans, seçili hafta — kullanıcı paneli tekrar açtığında kaldığı yerden devam eder
- Dil tercihi yerel olarak saklanır ve bir sonraki girişte otomatik uygulanır
- Çıkış (logout) eylemi oturumu sonlandırır ve giriş ekranına döner

---

## 3. Veri Modeli (Sağlanacak Veri)

Bu bölüm, modülün dış dünyadan (Excel veya API) aldığı veriyi tanımlar. Bu yapılar, hem Excel sayfasındaki sütunlar hem de API yanıtındaki alanlar için zorunlu sözleşmedir.

### 3.1 Ajans

| Alan adı | Tip | Zorunlu | Açıklama / Format |
|---|---|---|---|
| Ajans adı | Metin | Evet | Sistemde benzersizdir; eşleştirme anahtarıdır. **Büyük/küçük harf ve boşluk dahil tam eşleşme** kuralı geçerlidir |
| Ülke | Metin (ülke kodu) | Evet | Örn. `TR`, `ID`, `AE`, `EG`, `KW` |
| Ajans sahibi platform numarası | Tam sayı | Evet | Sahibin sistemdeki kullanıcı numarası (UNO) |
| Sahip iletişim numarası | Metin | Hayır | WhatsApp formatında telefon numarası |
| Yayıncı davet kodu | Metin | Hayır | Yeni yayıncıların ajansa katılmak için kullandığı kod |
| Ajans davet kodu | Metin | Hayır | Ajans seviyesinde davet kodu |
| Yayıncı sayısı | Tam sayı | Hayır | Toplam bağlı yayıncı sayısı (referans amaçlı) |

### 3.2 Yayıncı (Haftalık Kayıt)

Her kayıt, belirli bir yayıncının belirli bir haftadaki performansını ifade eder.

| Alan adı | Tip | Zorunlu | Açıklama |
|---|---|---|---|
| Yayıncı numarası | Tam sayı | Evet | Platformdaki kullanıcı numarası. **Tek başına benzersiz değildir**; ajans adı ile birleştirilerek tekil anahtar oluşturulur |
| Görünen ad | Metin | Evet | Yayıncının kullanıcı adı |
| Sertifikasyon | Metin | Hayır | Sertifika durumu |
| Bölge | Metin | Hayır | Coğrafi bölge |
| Ajansa katılım tarihi | Tam sayı (8 hane) | Evet | `YYYYAAGG` formatı, örn. `20251114` = 14 Kasım 2025 |
| Ajans adı | Metin | Evet | Kayda bağlı ajansın adı |
| Toplam gelir | Tam sayı | Evet | Haftanın toplam geliri (birimsiz, ondalıksız) |
| Mesaj geliri | Tam sayı | Evet | Metin mesajlaşma geliri |
| Burn mesaj geliri | Tam sayı | Evet | Burn mesaj geliri (mesaj kategorisine dahil edilir) |
| Oda hediyesi geliri | Tam sayı | Evet | Yayın odasına verilen sanal hediyelerden gelen gelir |
| Sesli görüşme geliri | Tam sayı | Evet | Bire bir veya grup sesli görüşme geliri |
| Video görüşme geliri | Tam sayı | Evet | Video görüşme geliri |
| Video eşleşme geliri | Tam sayı | Evet | Video eşleşme geliri (video kategorisine dahil edilir) |
| Hediye miktarı | Tam sayı | Hayır | Referans alanı (modül hesabında kullanılmaz; bkz. §6.4) |
| Aktif süre | Tam sayı | Evet | Ham değer **saniye** cinsindendir |
| Yayıncı ödülü | Tam sayı | Evet | Platformdan verilen ödül |
| TOP yayıncı bonusu | Tam sayı | Evet | Üst performanslı yayıncı bonusu |

### 3.3 Hafta

| Alan | Tip | Açıklama |
|---|---|---|
| Hafta adı | Metin | Format: `AA.GG-AA.GG` (örn. `12.29-1.4` = 29 Aralık – 4 Ocak). Hafta adı kayıtların gruplandırma anahtarıdır |
| Başlangıç tarihi | Tarih | Hafta adından türetilir (bkz. §6.10 yıl belirleme kuralı). **Aralığın ilk günü dahildir** |
| Bitiş tarihi | Tarih | Hafta adından türetilir. **Aralığın son günü dahildir** |

---

## 4. Veri Kaynağı: İki Mod

Modül, veri girişi için **iki modu da** desteklemelidir. Hangi modun kullanılacağı kurulum zamanında konfigüre edilebilir; ikisinin aynı anda etkin olması da mümkündür.

### 4.1 Mod A — Excel Yükleme (Yöneticiye Açık)

- Yönetici, panele sürükle-bırak veya dosya seçici aracılığıyla dosya yükler
- **Haftalık performans dosyası:**
  - Excel formatı
  - Tek dosya birden fazla **sekme** içerebilir; her sekme bir haftaya karşılık gelir
  - Sekmenin adı hafta adıdır (`AA.GG-AA.GG`)
  - Tek yüklemede **en fazla 20 dosya** kabul edilir
- **Ajans bilgi dosyası:**
  - Tek bir sekmeden oluşur; sekme adı tam olarak `agency` olmalıdır
  - Her satır bir ajansı tanımlar
- **Doğrulama kuralları:**
  - Eksik veya beklenmedik sütun başlığı varsa kullanıcıya **net bir hata mesajı** gösterilir
  - Yanlış sekme adı, format hatası, veri tipi uyumsuzluğu açıkça raporlanır
- **Üzerine yazma kuralı:**
  - Sistemde zaten kayıtlı bir hafta adına sahip sekme **üzerine yazılmaz**; sessizce atlanır veya kullanıcıya bilgi verilir
  - Ajans bilgi dosyası ise üzerine yazılır (en yeni dosya geçerlidir)

### 4.2 Mod B — Dış API Entegrasyonu

Modül, dış bir veri kaynağından aşağıdaki bilgileri çekebilmelidir:

- Ajans listesi ve ajans detay bilgileri
- Belirli bir haftanın tüm yayıncı kayıtları (ajans bazında veya toplu)
- Belirli bir yayıncının tüm haftalardaki kayıtları
- Sistemdeki mevcut hafta listesi

**API çağrı sıklığı:**
- Anlık (kullanıcı sayfayı açtığında / yenilediğinde)
- Zamanlanmış (örn. günde bir veya haftada bir senkronizasyon) — kurulumda konfigüre edilebilir olmalı

**Kimlik doğrulama:**
- Dış API çağrıları için gizli bir anahtar / belirteç kullanılmalı
- Anahtar konfigürasyon dosyasında saklanmalı, kullanıcı arayüzünde gösterilmemelidir

### 4.3 Önbellekleme ve Saklama

- Yüklenen / çekilen veriler **sunucu tarafında kalıcı olarak** saklanır
- Sunucu yeniden başlasa da veri kaybolmaz
- Mevcut bir hafta adıyla yeni veri gelirse **üzerine yazılmaz**; yalnızca yeni hafta adları sisteme eklenir
- Ajans bilgisi güncellenebilir (en son veri geçerlidir)
- **"Tümünü Temizle"** işlemi tüm haftalık verileri **geri alınamaz şekilde** siler; onay penceresi gerektirir

---

## 5. Ekranlar ve Davranışlar

Aşağıdaki ekranlar tek bir responsive arayüz içinde çözünürlüğe göre uyarlanır. Geniş ekranda yan yana yerleşen kart ve tablolar, dar ekranda alt alta dizilir; tablolar dar ekranda yatay kaydırma ile gösterilir.

### 5.1 Giriş Ekranı

**Amaç:** Kullanıcının kimliğini doğrulamak.

**İçerik:**
- Hesap adı alanı
- Parola alanı (gizli karakter)
- Giriş düğmesi
- Dil seçici (TR / EN / ZH)

**Davranış:**
- Hatalı kimlik bilgisinde alan altında net hata mesajı (parola gizli kalır)
- Boş alan gönderilemez (alan bazlı uyarı)
- Başarılı girişte rol ve kısıtlamalara göre yönlendirme (bkz. §2.2)

### 5.2 Ajans Seçim Ekranı

**Amaç:** Kullanıcının çalışmak istediği ajansı seçmesi.

**İçerik:**
- Ajanslar **ülkeye göre gruplanmış** liste/kart görünümünde
- Ülkeler, **en son yüklenen haftanın** toplam gelirine göre büyükten küçüğe sıralanır
- Her ülke içinde ajanslar da gelire göre büyükten küçüğe sıralanır
- Sayfalama: sayfa başına **20 ajans**
- Arama kutusu

**Arama davranışı:**
- Kullanıcı **metin** girerse → ajans adına göre filtreleme yapılır
- Kullanıcı **yalnız rakam** girerse → sistem bu numaranın hangi ajans sahibine ait olduğunu kontrol eder; eşleşme bulunursa ajans adı ve bir "Git" düğmesi gösterilir; Enter veya düğme ile doğrudan o ajansın panosuna gider

**Yetki:**
- Yönetici tüm ajansları görür
- Alt kullanıcı yalnız izin verilen ülke / ajans kombinasyonunu görür

### 5.3 Ajans Panosu — Üst Bilgi Çubuğu

**İçerik:**
- Ajans adı
- Ajans sahibinin platform numarası — **tıklanınca panoya kopyalanır**, "kopyalandı" geri bildirimi gösterilir
- Ülke
- Sahibin WhatsApp numarası — **tıklanınca panoya kopyalanır**
- Yayıncı davet kodu — **tıklanınca panoya kopyalanır**
- **Seçili haftanın** ajans seviyesi (S-G veya Seviyesiz) ve toplam gelir

### 5.4 Ajans Panosu — Hafta Sekmeleri

- Sistemdeki tüm yüklü haftalar sekme olarak gösterilir
- Varsayılan: **en son hafta** seçilidir
- Sekme değiştiğinde özet kartlar ve seviye bilgisi güncellenir (trend grafikleri tüm haftaları gösterdiği için sabit kalır)

### 5.5 Ajans Panosu — Özet Kartlar (10 Kart, İki Grup)

Seçili haftaya ait veriler iki kart grubunda gösterilir.

**Grup 1 — İstatistik:**

| Kart | Hesaplama |
|---|---|
| Toplam Gelir | Seçili haftadaki tüm yayıncıların toplam gelir alanlarının toplamı |
| Yayıncı Ödülü | Tüm yayıncıların yayıncı ödülü alanlarının toplamı |
| TOP Yayıncı Bonusu | Tüm yayıncıların TOP yayıncı bonusu alanlarının toplamı |
| Aktif Yayıncı Sayısı | Toplam gelir > 0 olan yayıncı sayısı |
| Yeni Yayıncı Sayısı | Katılım tarihi seçili haftanın başlangıç ve bitiş günleri arasında (dahil) olan yayıncı sayısı |

**Grup 2 — Gelir Kırılımı:**

| Kart | Hesaplama (bkz. §6.4) |
|---|---|
| Oda Hediyesi Geliri | Tüm yayıncıların oda hediyesi alanlarının toplamı |
| Mesaj Geliri | (Mesaj + Burn mesaj) toplamı |
| Sesli Görüşme Geliri | Tüm yayıncıların sesli görüşme alanlarının toplamı |
| Video Görüşme Geliri | (Video + Video eşleşme) toplamı |
| Diğer Gelir | Toplam − (Mesaj + Oda + Sesli + Video) |

Her kartın görsel kimliği (renk, ikon) kategorisine göre ayrışmalıdır; ana toplam ve kırılım kartları birbirinden görsel olarak ayırt edilebilir olmalıdır.

### 5.6 Ajans Panosu — Trend Grafikleri

Yalnızca **2 veya daha fazla** hafta verisi sistemde varsa gösterilir.

**Grafik 1 — Yayıncı Trendi:**
- X ekseni: hafta adları (kronolojik sırada)
- Y ekseni: yayıncı sayısı (tam sayı)
- İki seri:
  - Aktif yayıncı sayısı
  - Yeni yayıncı sayısı

**Grafik 2 — Gelir Trendi:**
- X ekseni: hafta adları
- Y ekseni: gelir (milyon birim cinsinden gösterilir; örn. 12.5M)
- Beş seri:
  - Toplam gelir
  - Mesaj geliri
  - Oda hediyesi geliri
  - Sesli + Video geliri (tek seri olarak birleştirilmiş)
  - Diğer gelir

Her seri farklı bir renge sahip olmalı; üzerine gelince (hover) ilgili haftanın değerleri gösterilmelidir.

### 5.7 Ajans Panosu — Yayıncı Sıralama Tablosu

**Bağımsız hafta seçimi:** Bu tablo için ayrı bir hafta sekme seçici bulunur (üstteki panodan bağımsız).

**Üç sekme:**

| Sekme | İçerik |
|---|---|
| Tüm Yayıncılar | Seçili haftada toplam geliri > 0 olan tüm yayıncılar, gelire göre büyükten küçüğe |
| Yeni Yayıncılar | Katılım tarihi seçili hafta aralığına denk gelen yayıncılar, gelire göre sıralı |
| TOP Yayıncılar | TOP yayıncı bonusu > 0 olan yayıncılar |

**Tablo sütunları:**

| Sütun | Açıklama |
|---|---|
| Ad | Yayıncının görünen adı |
| Seviye | S-G rozeti, renkli |
| Yayıncı No | Tıklanınca panoya kopyalanır |
| Sertifikasyon | Sertifikasyon durumu |
| Bölge | Coğrafi bölge |
| Katılım Tarihi | `YYYYAAGG` → okunabilir tarih (örn. `14.11.2025`) |
| Toplam Gelir | Binlik ayraçlı tam sayı |
| Mesaj Geliri | (Mesaj + Burn mesaj) |
| Oda Geliri | Oda hediyesi |
| Görüşme Geliri | (Sesli + Video + Video eşleşme) |
| Diğer Gelir | §6.4 formülüne göre |
| Aktif Süre | `S sa D dk` formatı (bkz. §6.6) |
| Yayıncı Ödülü | Binlik ayraçlı tam sayı |
| TOP Bonus | Binlik ayraçlı tam sayı |

**Sayfalama:** Sayfa başına **20 yayıncı**; ileri/geri ve ilk/son sayfa düğmeleri.

### 5.8 Yayıncı Geçmiş Araması

**Amaç:** Belirli bir yayıncının seçili ajanstaki tüm hafta geçmişini görüntülemek.

**Girdi:** Yayıncı numarası (sayısal alan)

**Kapsam:** Yalnızca **seçili ajans** içinde arama yapılır; aynı numaraya sahip farklı ajanslardaki yayıncılar dahil edilmez.

**Çıktı tablosu:**

| Sütun |
|---|
| Hafta |
| Toplam Gelir |
| Mesaj Geliri |
| Oda Geliri |
| Görüşme Geliri |
| Diğer Gelir |
| Aktif Süre (`S sa D dk`) |
| Yayıncı Ödülü |
| TOP Bonus |

Yayıncı bulunamadığında uygun bir bilgilendirme mesajı gösterilir.

### 5.9 Hesap Yönetimi Ekranı (Yalnız Yönetici)

**İçerik:**
- Mevcut hesapların listesi (yönetici dahil)
- Yeni hesap oluşturma formu
- Hesap düzenleme ve silme eylemleri

**Hesap alanları:**
- Hesap adı (oluşturma sırasında belirlenir, sonradan değişmez)
- Parola (sonradan değiştirilebilir)
- İzin verilen ülkeler (çoklu seçim, opsiyonel)
- İzin verilen ajanslar (çoklu seçim, opsiyonel)

**Dinamik filtreleme:**
- Ülke seçimi yapılırsa, ajans seçici yalnızca o ülkelerin ajanslarını listeler
- Ülke seçimi boş ise tüm ajanslar listelenir

**Kurallar:**
- Yönetici hesabı silinemez
- Hesap adı ve parola için **"Kopyala" düğmesi** bulunur
- Liste sayfalanır (sayfa başına 10 hesap)

### 5.10 Veri Yükleme Ekranı (Yalnız Yönetici)

**İçerik:**
- Haftalık veri yükleme bölümü (sürükle-bırak + dosya seçici, çoklu dosya kabul)
- Ajans bilgi yükleme bölümü (tek dosya)
- Yüklenen dosyaların listesi (görsel takip amacıyla)
- **"Tümünü Temizle"** düğmesi (zorunlu onay penceresi)

**Geri bildirim:**
- Her yükleme sonrası kaç ajansın / kaç haftanın / kaç satırın işlendiği özet olarak gösterilir
- Doğrulama hatalarında (eksik sütun, yanlış sekme adı vb.) net hata mesajı verilir
- "Tümünü Temizle" işlemi tamamlandığında ekran sıfırlanır

> **Not:** Yüklenen dosyalar listesinden bir dosya adını çıkarmak, o dosyanın verisini sunucudan **silmez**. Liste yalnızca görsel takip içindir. Veriyi gerçekten silmek için "Tümünü Temizle" gerekir.

---

## 6. İş Kuralları

Tüm aşağıdaki kurallar **tek tutarlı set**tir; özet ve detay görünümlerinde aynı formüller geçerlidir.

### 6.1 Aktif Yayıncı Tanımı

Bir yayıncı, seçili haftadaki **toplam geliri > 0** ise "aktif" sayılır.

### 6.2 Yeni Yayıncı Tanımı

Bir yayıncı, **ajansa katılım tarihi** seçili haftanın **başlangıç ve bitiş günleri arasında (her iki gün dahil)** ise "yeni" sayılır.

Örnek: `1.5-1.11` haftası için katılım tarihi `20260105` (5 Ocak) ile `20260111` (11 Ocak) arasında olan yayıncılar yeni sayılır.

### 6.3 TOP Yayıncı Tanımı

Bir yayıncı, seçili haftadaki **TOP yayıncı bonusu > 0** ise "TOP" sayılır.

### 6.4 Gelir Kategorileri (Tek Formül)

| Kategori | Formül |
|---|---|
| Mesaj | Mesaj geliri + Burn mesaj geliri |
| Oda | Oda hediyesi geliri |
| Sesli | Sesli görüşme geliri |
| Video | Video görüşme geliri + Video eşleşme geliri |
| **Diğer** | **Toplam gelir − (Mesaj + Oda + Sesli + Video)** |

> Hediye miktarı alanı modül hesaplamalarında **kullanılmaz**; yalnızca referans olarak saklanır.

### 6.5 Seviye Eşikleri (Tek Set)

Seviye, **seçili haftanın toplam gelirine** göre hesaplanır (tüm sezonun değil). Ajans ve yayıncı için ayrı eşikler:

| Seviye | Ajans (haftalık toplam gelir) | Yayıncı (haftalık gelir) |
|---|---|---|
| S | ≥ 100.000.000 | ≥ 25.000.000 |
| A | ≥ 50.000.000 | ≥ 15.000.000 |
| B | ≥ 25.000.000 | ≥ 7.500.000 |
| C | ≥ 10.000.000 | ≥ 2.500.000 |
| D | ≥ 5.500.000 | ≥ 1.000.000 |
| E | ≥ 2.000.000 | ≥ 500.000 |
| F | ≥ 500.000 | ≥ 100.000 |
| G | ≥ 100.000 | ≥ 50.000 |
| Seviyesiz | < 100.000 | < 50.000 |

> Bu eşikler **konfigüre edilebilir** olmalıdır (sezon başında değişebilir; arayüzden veya yapılandırma dosyasından güncellenebilir). Aynı eşik seti hem geniş ekranda hem dar ekranda kullanılır.

### 6.6 Aktif Süre Gösterim Formatı (Tek Format)

- Ham veri **saniye** cinsindendir
- Tüm ekranlarda gösterim: **`S sa D dk`** (örn. `12 sa 35 dk`)
- 1 saatten az süreler: **`D dk`** (örn. `42 dk`)
- 1 dakikadan az süreler: **`<1 dk`**

### 6.7 Para Formatı

- Binlik ayraçlı tam sayı, ondalık yok
- Binlik ayraç **seçili dile göre değişebilir** (TR: `1.234.567`, EN: `1,234,567`, ZH: `1,234,567`)
- Trend grafiklerinde milyon kısaltması (`12.5M`) tercih edilir

### 6.8 Hafta Veri Eşsizliği

- Aynı hafta adına sahip yeni veri geldiğinde mevcut veri **üzerine yazılmaz**
- Ajans bilgisi ise üzerine yazılır

### 6.9 Tanım Anahtarları

- **Ajans:** ajans adı (büyük/küçük harf, boşluk dahil tam eşleşme)
- **Yayıncı:** ajans adı + yayıncı numarası bileşik anahtarı (aynı numara farklı ajanslarda farklı kişi sayılır)

### 6.10 Yıl Belirleme Kuralı

Hafta adı `AA.GG-AA.GG` yıl içermez. Yıl belirleme **sezon tabanlıdır** ve konfigüre edilebilir olmalıdır:

- Mevcut sezon (2025-2026): Aralık ayını içeren hafta parçaları → 2025, diğer aylar → 2026
- Bu kural konfigüre edilebilir bir tablodan okunmalıdır (örn. `{ ay → yıl }` haritası)
- Sezon değiştiğinde sadece konfigürasyon güncellenmelidir

### 6.11 Sıralama Kuralları

- Ajans seçim ekranındaki ülke ve ajans sıralaması: **en son yüklenen haftanın** toplam gelirine göre büyükten küçüğe
- Yayıncı sıralama tablosu (Tüm / Yeni / TOP sekmeleri): seçili haftada toplam gelire göre büyükten küçüğe

### 6.12 Sezon Geçişi

Sezon kavramı **ileriye dönüktür**: yeni sezon başladığında konfigürasyon ile yıl haritası güncellenir; eski sezonun verileri silinmez, hafta adıyla saklanmaya devam eder.

---

## 7. Arayüz, Tasarım ve Erişilebilirlik

### 7.1 Responsive Davranış

Modül **tek bir kod yoluyla** hem geniş hem dar ekranlarda çalışır:

| Bileşen | Geniş ekran | Dar ekran |
|---|---|---|
| Özet kartlar | 5'li satırlar halinde grid | 2'li veya 1'li dikey dizilim |
| Trend grafikleri | Yan yana iki grafik veya geniş tek grafik | Üst üste, tam genişlik |
| Tablo | Tüm sütunlar görünür | Yatay kaydırma; öncelikli sütunlar (ad, gelir) sabit kalabilir |
| Hafta sekmeleri | Yatay liste | Yatay kaydırılabilir veya açılır liste |
| Sayfalama | Sayfa numaralı | Önceki / Sonraki düğmeleri |
| Menü / navigasyon | Üst çubuk | Üst çubuk + (gerekirse) hamburger menü |

### 7.2 Tema ve Renk Paleti (Referans)

Aşağıdaki palet **referans** niteliğindedir; modül kurumsal kimliğe uyarlanabilir olmalıdır.

- Ana vurgu: indigo / mor tonları (örn. `#667eea`)
- İkincil vurgu: mor (`#764ba2`)
- Başarı: yeşil (`#10b981`)
- Uyarı: turuncu (`#f59e0b`)
- Tehlike: kırmızı (`#ef4444`)
- Arka plan: açık gri (`#f5f5f5`), kart arka planı: çok açık mavi (`#f8f9ff`)

**Kategori renkleri** (özet kartları ve grafik serileri için):

| Kategori | Renk önerisi |
|---|---|
| Toplam Gelir | İndigo |
| Yayıncı Ödülü | Turuncu |
| TOP Bonus | Sarı |
| Aktif Yayıncı | Mavi |
| Yeni Yayıncı | Yeşilimsi |
| Mesaj | Açık turuncu |
| Oda | Yeşil |
| Sesli | Mor |
| Video | Pembe |
| Diğer | Cyan |

### 7.3 Etkileşim Geri Bildirimi

- Tıklanabilir öğelerde hover durumunda görsel değişim (renk, gölge)
- Kopyalama eyleminden sonra **"Panoya kopyalandı"** bildirimi (kısa süreli ekran üstü uyarı)
- Sürükle-bırak alanı: üzerine dosya sürüklendiğinde rengi değişir
- Uzun süren işlemler (yükleme, API çağrısı) için **yükleme göstergesi** bulunur
- Hatalar net, kullanıcının anlayabileceği dilde mesajlarla iletilir

### 7.4 Erişilebilirlik

- Klavye ile gezinti: Tab / Shift+Tab ile tüm etkileşimli öğelere ulaşılabilir
- Görsel kontrast oranı yeterli (WCAG AA seviyesi tercih edilir)
- İkonların yanında metin açıklaması bulunur
- Tablo başlıkları ve form etiketleri ekran okuyucu için anlamlı

### 7.5 Çoklu Dil

- Desteklenen diller: **Türkçe (TR), İngilizce (EN), Çince (ZH)**
- Tüm arayüz metinleri **tek bir merkezi metin sözlüğünde** tutulmalıdır
- Sözlük, eklenmesi olası yeni diller için genişletilebilir olmalıdır
- Dil seçimi kullanıcının dil tercihine göre kalıcıdır
- Sayı / tarih formatları seçili dile göre uyarlanır

### 7.6 Tarih ve Sayı Yerelleştirme

- Tarihler kullanıcı diline göre yerelleştirilir (örn. TR: `14.11.2025`, EN: `Nov 14, 2025`, ZH: `2025年11月14日`)
- Binlik ve ondalık ayraçlar yerel kurallara göre değişir
- Hafta adı (`AA.GG-AA.GG`) ham formatta kalır (sistem tanımlayıcısı olduğu için)

---

## 8. Performans, Sınırlar ve Veri Hacmi

### 8.1 Beklenen Veri Büyüklüğü

- Sistemde yaklaşık **500+ ajans** beklenebilir
- Her hafta için **on binlerce yayıncı kaydı** beklenebilir
- Tüm sezon (52 hafta) için toplam veri büyüklüğü **birkaç on MB ile birkaç yüz MB** arasında değişir
- Tek bir haftalık veri dosyası tipik olarak **5-15 MB** arasındadır

### 8.2 Performans Hedefleri

| Senaryo | Hedef yanıt süresi |
|---|---|
| Giriş ekranından panoya geçiş | < 2 saniye |
| Ajans seçim ekranı yüklenme | < 1.5 saniye |
| Ajans panosu açılışı (özet + grafik + tablo) | < 2 saniye |
| Hafta sekmesi değiştirme | < 500 ms |
| Yayıncı sıralama sekmesi değiştirme | < 500 ms |
| Sayfalama sayfa değiştirme | < 300 ms |
| Yayıncı geçmiş araması | < 1 saniye |
| Excel yükleme + işleme (1 dosya, 1 hafta) | < 10 saniye |

### 8.3 Sınırlar

- Tek yüklemede maksimum **20 dosya**
- Bir Excel sayfasında maksimum **100.000 satır** (yayıncı kaydı)
- Sayfalama: 20 öğe/sayfa (sayfalanan tüm listeler için varsayılan)

### 8.4 Önbellek ve Saklama

- Haftalık veriler sunucu tarafında **kalıcı** olarak saklanır
- Ajans bilgisi kalıcı olarak saklanır; üzerine yazılır
- Oturum bilgisi ve dil tercihi **kullanıcının tarayıcısında yerel olarak** saklanır

---

## 9. Güvenlik Beklentileri

### 9.1 Kimlik Doğrulama

- Parolalar **düz metin olarak saklanmamalıdır** (geri çevrilemeyen bir özetleme uygulanmalıdır)
- Mevcut sistemdeki "şifrenin yönetici ekranında açık metin görüntülenmesi" davranışı **yeni modülde kaldırılmalıdır**; bunun yerine "parolayı sıfırla" eylemi sunulmalıdır
- İlk yönetici parolasının ilk girişten sonra **zorunlu olarak değiştirilmesi** beklenir

### 9.2 Yetki Kontrolü

- **Her API uç noktasında** rol ve kısıt kontrolü yapılmalıdır (ön yüze güven duyulmaz)
- Alt kullanıcı, izin verilmeyen ajans verisine erişim isterse sunucu reddetmelidir

### 9.3 Oturum

- Oturum belirteci süreli olmalı (örn. 7 gün)
- Çıkış eylemi belirteci geçersiz kılar
- Çoklu cihaz girişi kabul edilir (kısıt yoksa)

### 9.4 Hassas İşlemler

- Yönetici tarafından yapılan silme / temizleme / hesap silme eylemleri **zorunlu onay penceresi** gerektirir
- Bu eylemler **denetim kaydında** (audit log) tutulmalıdır: kim, ne zaman, hangi eylemi yaptı

### 9.5 Dış API

- Dış veri kaynağı API'leri için **gizli anahtarlar / belirteçler** güvenli şekilde saklanır
- Anahtarlar arayüzde gösterilmez, sürüm kontrolünde tutulmaz

### 9.6 Veri Aktarımı

- Tüm istemci-sunucu iletişimi **şifreli kanal** (HTTPS) üzerinden yapılır
- Dosya yüklemelerinde tip ve boyut doğrulaması sunucu tarafında da uygulanır

---

## 10. Kabul Kriterleri

Modülün tamamlanmış sayılması için aşağıdaki senaryolar tek tek çalıştırılıp doğrulanır.

### 10.1 Giriş ve Yönlendirme

- [ ] Geçerli yönetici hesabı ile giriş yapılır; ajans seçim ekranına gidilir
- [ ] Geçersiz parola ile giriş reddedilir, kullanıcıya net hata gösterilir
- [ ] Çıkış sonrası tekrar girişte hesap, ajans ve hafta tercihi hatırlanır
- [ ] 2 ajansa atanmış alt kullanıcı, ajans seçim ekranını görür
- [ ] 1 ajansa atanmış ve ülke kısıtı olmayan alt kullanıcı, doğrudan o ajansın panosuna yönlendirilir
- [ ] 2 ülkeye atanmış alt kullanıcı, yalnız o ülkelerdeki ajansları görür

### 10.2 Veri Alımı

- [ ] Yönetici 1 Excel dosyası yükler; içindeki tüm hafta sekmeleri sisteme alınır
- [ ] Yönetici aynı hafta adına sahip yeni veri yükler; mevcut veri **değişmez**
- [ ] Yönetici ajans bilgi dosyasını yükler; ajanslar güncellenir
- [ ] Hatalı format / eksik sütun durumunda net hata mesajı gösterilir
- [ ] API modunda dış kaynaktan veri çekildiğinde içerik aynı kurallarla işlenir
- [ ] "Tümünü Temizle" eylemi onay penceresi olmadan ilerlemez; onay sonrası tüm haftalık veri silinir

### 10.3 Pano İçeriği

- [ ] Pano açıldığında varsayılan olarak **en son hafta** seçilidir
- [ ] Hafta sekmesi değişince özet kartlar ve seviye bilgisi 500 ms içinde güncellenir
- [ ] Toplam gelir kartı = tüm yayıncıların toplam gelir alanlarının toplamı (matematiksel doğrulama)
- [ ] Aktif yayıncı sayısı = gelir > 0 olan yayıncı sayısı (matematiksel doğrulama)
- [ ] Yeni yayıncı sayısı, katılım tarihi hafta aralığında (sınırlar dahil) olan yayıncı sayısına eşit
- [ ] Gelir kırılım kartlarının toplamı, toplam gelir kartına eşit (yuvarlama farkı hariç)
- [ ] 1 hafta verisi varken trend grafikleri gizlidir; 2 hafta olunca görünür hale gelir
- [ ] Üst bilgi çubuğundaki numara / WhatsApp / davet kodu tıklanınca panoya kopyalanır ve geri bildirim gösterilir

### 10.4 Yayıncı Sıralama ve Arama

- [ ] Tüm Yayıncılar sekmesi gelir > 0 olanları gelire göre büyükten küçüğe listeler
- [ ] Yeni Yayıncılar sekmesi sadece o hafta katılanları listeler
- [ ] TOP Yayıncılar sekmesi sadece TOP bonus > 0 olanları listeler
- [ ] Sayfa başına 20 yayıncı görünür; sayfalama doğru çalışır
- [ ] Yayıncı numarası tıklanınca panoya kopyalanır
- [ ] Aktif süre tüm tablolarda `S sa D dk` formatında gösterilir
- [ ] Yayıncı geçmiş araması yalnızca seçili ajans kapsamında çalışır; farklı ajanslardaki aynı numara dahil edilmez

### 10.5 Seviye Hesaplaması

- [ ] §6.5 tablosundaki tüm eşik değerleri için sınır testleri yapılır (örn. ajans toplam geliri 100.000.000 olan ajans S seviyesi alır, 99.999.999 olan A seviyesi alır)
- [ ] Eşik konfigürasyonu değiştirildiğinde seviyeler otomatik güncellenir

### 10.6 Hesap Yönetimi

- [ ] Yönetici yeni alt hesap oluşturur; alt hesap o hesapla giriş yapabilir
- [ ] Yönetici alt hesabın parolasını değiştirir; eski parola çalışmaz, yeni parola çalışır
- [ ] Yönetici alt hesabın izin verilen ajans listesini günceller; alt hesap girişinde yeni liste geçerli olur
- [ ] Ülke seçimi yapıldığında ajans seçici dinamik olarak filtrelenir
- [ ] Yönetici hesabı silinmeye çalışıldığında işlem reddedilir

### 10.7 Çoklu Dil

- [ ] Arayüz TR, EN, ZH dillerinde tutarlı şekilde görünür; eksik çeviri kalmaz
- [ ] Dil değişimi anında uygulanır
- [ ] Tarih ve sayı formatları seçili dile göre yerelleştirilir

### 10.8 Responsive

- [ ] Geniş ekranda (≥ 1200px) tüm kartlar ve tablo sütunları görünür
- [ ] Tablet ekranda (768-1199px) kartlar 2-3'lü grid'e geçer; tablo yatay kaydırma sağlar
- [ ] Mobil ekranda (< 768px) kartlar dikey diziye geçer; menü kompakt görünür; tablo yatay kaydırma sağlar
- [ ] Tüm etkileşimler dokunmatik ekranda çalışır

### 10.9 Performans

- [ ] §8.2'deki tüm hedefler temsil edici veri büyüklüğü ile karşılanır
- [ ] 500+ ajans listelendiğinde ajans seçim ekranı 1.5 saniyeden hızlı açılır

### 10.10 Güvenlik

- [ ] Parolalar veritabanında özetlenmiş halde saklanır
- [ ] Alt kullanıcı, izin verilmeyen bir ajansın verisini doğrudan API çağrısıyla istese sunucu reddeder
- [ ] Tüm hassas eylemler denetim kaydında görünür

---

## Ek A — Excel Sayfa Şablonları

### A.1 Haftalık Performans Dosyası

- Bir dosyada birden fazla sekme olabilir; her sekme bir haftaya karşılık gelir
- Sekme adı = hafta adı (`AA.GG-AA.GG`)

**Sütun başlıkları (satır 1):**

| Sütun adı | Tip |
|---|---|
| `agencyName` | Metin |
| `userNo` | Tam sayı |
| `userName` | Metin |
| `certification` | Metin |
| `region` | Metin |
| `bindTime` | Tam sayı (`YYYYAAGG`) |
| `totalAmount` | Tam sayı |
| `msgAmount` | Tam sayı |
| `burnMsgAmount` | Tam sayı |
| `roomGiftAmount` | Tam sayı |
| `voiceAmount` | Tam sayı |
| `videoAmount` | Tam sayı |
| `videoMatchAmount` | Tam sayı |
| `giftAmount` | Tam sayı |
| `activeTime` | Tam sayı (saniye) |
| `Host Rewards` | Tam sayı |
| `TOP Host Bonus` | Tam sayı |

**Örnek satır:**

```
agencyName    | userNo    | userName | certification | region | bindTime   | totalAmount | msgAmount | burnMsgAmount | roomGiftAmount | voiceAmount | videoAmount | videoMatchAmount | giftAmount | activeTime | Host Rewards | TOP Host Bonus
Ajans Aydın   | 123456789 | Aylin    | Resmi         | TR     | 20251114   | 5500000     | 1200000   | 50000         | 800000         | 1500000     | 1800000     | 150000           | 0          | 158400     | 250000       | 0
```

### A.2 Ajans Bilgi Dosyası

- Tek bir sekme: `agency`

**Sütun başlıkları:**

| Sütun adı | Tip |
|---|---|
| `Agency Name` | Metin |
| `Country` | Metin (ülke kodu) |
| `Agency owner UNO` | Tam sayı |
| `Owner whatsapp` | Metin (telefon) |
| `Host Invitation code` | Metin |
| `Agency Invitation code` | Metin |
| `Number of hosts` | Tam sayı |

**Örnek satır:**

```
Agency Name | Country | Agency owner UNO | Owner whatsapp  | Host Invitation code | Agency Invitation code | Number of hosts
Ajans Aydın | TR      | 987654321        | +905551234567   | HOST-AYD-2025        | AGY-AYD-2025           | 42
```

---

## Ek B — API Veri Şemaları (Örnek)

Aşağıdaki şemalar dış API entegrasyonu (Mod B) için örnek niteliğindedir. Alan adları kurum API kontratına göre uyarlanabilir; ancak **tüm alanlar §3 veri modelindeki kavramlarla bire bir eşleşmelidir**.

### B.1 Ajans Listesi (Ülkeye Göre Gruplu)

```json
{
  "agenciesByCountry": {
    "TR": [
      {
        "agencyName": "Ajans Aydın",
        "totalAmountLastWeek": 5500000,
        "ownerUNO": 987654321,
        "whatsapp": "+905551234567",
        "hostInvitationCode": "HOST-AYD-2025"
      }
    ],
    "ID": [ /* ... */ ]
  }
}
```

### B.2 Belirli Bir Haftanın Yayıncı Verisi

```json
{
  "agencyName": "Ajans Aydın",
  "weekName": "12.29-1.4",
  "weeklyStats": {
    "totalAmount": 5500000,
    "hostRewards": 250000,
    "topHostBonus": 0,
    "activeHostCount": 18,
    "newHostCount": 3,
    "roomGiftAmount": 800000,
    "msgAmount": 1250000,
    "voiceAmount": 1500000,
    "videoAmount": 1950000,
    "otherAmount": 0,
    "agencyLevel": "D"
  },
  "hostRanking": [
    {
      "userNo": 123456789,
      "userName": "Aylin",
      "certification": "Resmi",
      "region": "İstanbul",
      "bindTime": 20251114,
      "totalAmount": 5500000,
      "msgAmount": 1250000,
      "roomGiftAmount": 800000,
      "voiceAmount": 1500000,
      "videoAmount": 1950000,
      "otherAmount": 0,
      "activeTime": 158400,
      "hostRewards": 250000,
      "topHostBonus": 0,
      "hostLevel": "D"
    }
  ],
  "newHosts": [ /* aynı yapıda, yalnız o hafta katılanlar */ ]
}
```

### B.3 Yayıncı Geçmişi

```json
{
  "agencyName": "Ajans Aydın",
  "userNo": 123456789,
  "history": [
    {
      "weekName": "12.22-12.28",
      "totalAmount": 4200000,
      "msgAmount": 900000,
      "roomGiftAmount": 700000,
      "voiceAmount": 1300000,
      "videoAmount": 1300000,
      "otherAmount": 0,
      "activeTime": 144000,
      "hostRewards": 200000,
      "topHostBonus": 0
    },
    {
      "weekName": "12.29-1.4",
      "totalAmount": 5500000,
      "msgAmount": 1250000,
      "roomGiftAmount": 800000,
      "voiceAmount": 1500000,
      "videoAmount": 1950000,
      "otherAmount": 0,
      "activeTime": 158400,
      "hostRewards": 250000,
      "topHostBonus": 0
    }
  ]
}
```

### B.4 Hafta Listesi

```json
{
  "weeks": [
    { "weekName": "12.22-12.28" },
    { "weekName": "12.29-1.4" },
    { "weekName": "1.5-1.11" }
  ]
}
```

---

## Ek C — Ekran Yerleşim Taslakları

> Aşağıdaki taslaklar yalnız **yerleşim ve hiyerarşi referansı** sağlar; nihai görsel tasarım kurumsal kimliğe göre yapılır.

### C.1 Ajans Seçim Ekranı (Geniş Ekran)

```
+--------------------------------------------------------------+
| [LOGO]   Ajans Paneli                  [Dil ▼] [Çıkış]       |
+--------------------------------------------------------------+
| [🔍 Ajans adı veya sahip numarası ara...]                    |
+--------------------------------------------------------------+
| 🇹🇷 TÜRKİYE                                                    |
| +----------------+ +----------------+ +----------------+     |
| | Ajans A        | | Ajans B        | | Ajans C        |     |
| | 12.5M | S      | | 8.2M  | A      | | 5.5M  | D      |     |
| +----------------+ +----------------+ +----------------+     |
| (20 kart, sayfalanmış)                                       |
|                                              [< 1 2 3 ... >] |
+--------------------------------------------------------------+
| 🇮🇩 ENDONEZYA                                                  |
| ...                                                          |
+--------------------------------------------------------------+
```

### C.2 Ajans Panosu (Geniş Ekran)

```
+--------------------------------------------------------------+
| [LOGO]   Ajans Aydın    [Dil ▼] [Hesaplar] [Çıkış]           |
+--------------------------------------------------------------+
| Sahip: 987654321 📋 | TR | WA: +90... 📋 | Davet: HOST-A 📋  |
| Seviye: D | Toplam Gelir (12.29-1.4): 5.500.000              |
+--------------------------------------------------------------+
| [ 12.22-12.28 ] [• 12.29-1.4 ] [ 1.5-1.11 ]                  |
+--------------------------------------------------------------+
| ÖZET                                                         |
| +------+ +------+ +------+ +------+ +------+                |
| | Top. | | Ödül | | TOP  | | Aktif| | Yeni |                |
| | 5.5M | | 250K | | 0    | | 18   | | 3    |                |
| +------+ +------+ +------+ +------+ +------+                |
| +------+ +------+ +------+ +------+ +------+                |
| | Oda  | | Mesaj| | Ses  | | Video| | Diğer|                |
| | 800K | | 1.25M| | 1.5M | | 1.95M| | 0    |                |
| +------+ +------+ +------+ +------+ +------+                |
+--------------------------------------------------------------+
| TREND                                                        |
| +----------------------+ +----------------------+           |
| | Yayıncı Trendi       | | Gelir Trendi         |           |
| | (çizgi grafik)       | | (çizgi grafik)       |           |
| +----------------------+ +----------------------+           |
+--------------------------------------------------------------+
| YAYINCI SIRALAMA                                             |
| Hafta: [• 12.29-1.4 ] [...]                                  |
| [• Tüm ] [ Yeni ] [ TOP ]                                    |
| +----+----+----+----+----+----+----+----+----+----+         |
| | Ad | Sv | No | ...| Top| Msj| Oda| Grş| Dğr| Sür|         |
| +----+----+----+----+----+----+----+----+----+----+         |
| | ...                                              |         |
| +-------------------------------------------------+         |
|                                       [< 1 2 3 ... >]        |
+--------------------------------------------------------------+
| YAYINCI GEÇMİŞ ARAMA                                         |
| [🔍 Yayıncı No: ____________ ] [Ara]                         |
+--------------------------------------------------------------+
```

### C.3 Ajans Panosu (Dar Ekran)

```
+----------------------+
| ☰ Ajans Aydın  [Dil]|
+----------------------+
| Sahip: 987654321 📋 |
| TR | WA: +90... 📋  |
| Davet: HOST-A 📋    |
| Seviye D | 5.500.000 |
+----------------------+
| ⇆ [12.29-1.4]       |
+----------------------+
| ÖZET                 |
| +-------+ +--------+ |
| | Top.  | | Ödül   | |
| | 5.5M  | | 250K   | |
| +-------+ +--------+ |
| (kalan kartlar)      |
+----------------------+
| TREND                |
| (alt alta grafikler) |
+----------------------+
| YAYINCI SIRALAMA     |
| [• Tüm ][Yeni][TOP] |
| +------------------+ |
| | tablo (yatay     | |
| | kaydırma)        | |
| +------------------+ |
| [< Önceki | Sonraki >] |
+----------------------+
```

---

## Ek D — Terimler Sözlüğü

| Terim | Tanım |
|---|---|
| **Ajans** | Platforma bağlı, bir veya daha fazla yayıncıyı yöneten yapı |
| **Yayıncı (Host)** | Ajansa bağlı içerik üreten kullanıcı |
| **Hafta** | `AA.GG-AA.GG` formatında 7 günlük dönem |
| **Aktif Yayıncı** | Seçili haftada toplam geliri > 0 olan yayıncı |
| **Yeni Yayıncı** | Katılım tarihi seçili hafta aralığında (sınırlar dahil) olan yayıncı |
| **TOP Yayıncı** | Seçili haftada TOP bonus alan (> 0) yayıncı |
| **Toplam Gelir** | Yayıncının haftadaki tüm gelir kalemlerinin toplamı |
| **Mesaj Geliri** | Metin mesaj + burn mesaj geliri toplamı |
| **Oda Geliri** | Yayın odasında verilen sanal hediyelerden gelen gelir |
| **Sesli Geliri** | Sesli görüşme geliri |
| **Video Geliri** | Video görüşme + video eşleşme geliri toplamı |
| **Diğer Gelir** | Toplam − (Mesaj + Oda + Sesli + Video) |
| **Yayıncı Ödülü** | Platform tarafından verilen ödül |
| **TOP Bonus** | Üst performanslı yayıncılara verilen ek ödül |
| **Aktif Süre** | Yayıncının haftada aktif geçirdiği toplam süre |
| **Seviye** | Haftalık gelire göre belirlenen S-G arası kademe |
| **Yönetici** | Tüm ajansları gören ve sistemi yöneten kullanıcı |
| **Alt Kullanıcı** | Yalnız izin verilen ülke / ajansları gören kullanıcı |
| **Sezon** | Belirli bir yıl aralığını kapsayan dönem (örn. 2025-2026) |
| **Pano** | Bir ajansın özet ve detay bilgilerinin görüntülendiği ekran |

---

**Belge sonu.**
