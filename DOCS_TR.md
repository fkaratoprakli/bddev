# TanChat/TanStar Ajans Performans Yönetim Sistemi — İşlevsel Döküman

---

## 1. Sistemin Genel Amacı

Bu sistem, TanChat/TanStar adlı bir canlı yayın platformundaki **ajansların** haftalık performansını izlemek için tasarlanmış bir **veri paneli**dir.

Platformda ajanslar, bünyelerinde **yayıncılar** (host) barındırır. Yayıncılar platforma çeşitli içerik türleriyle gelir üretir. Ajans yöneticileri bu sistemi kullanarak kendi yayıncılarının haftalık gelir performansını, yeni katılımları ve trend verilerini takip eder.

---

## 2. Temel Kavramlar

### 2.1 Ajans
Platforma bağlı, bir veya daha fazla yayıncıyı yöneten yapıdır. Her ajansın şu bilgileri vardır:
- Benzersiz bir adı
- Ait olduğu ülkesi
- Sahibinin platform kullanıcı numarası (UNO)
- Sahibinin WhatsApp iletişim bilgisi
- Yayıncı davet kodu (yeni yayıncı kazanmak için kullanılır)
- Ajans davet kodu

### 2.2 Yayıncı (Host)
Ajansa bağlı içerik üreticisidir. Her yayıncının şu bilgileri vardır:
- Platform kullanıcı numarası (`userNo`) — sistemdeki birincil tanımlayıcı
- Kullanıcı adı
- Sertifikasyon durumu
- Bölge bilgisi
- Ajansa katılım tarihi (`bindTime`)

### 2.3 Hafta
Sistem **haftalık döngüde** çalışır. Her hafta "ay.gün-ay.gün" formatında isimlendirilir (örnek: "12.29-1.4" → 29 Aralık – 4 Ocak). Sistem 2025-2026 sezonuna kilitlidir: Aralık ayını içeren haftalar 2025 yılına, diğer tüm aylar 2026 yılına ait kabul edilir. Bu kural hem hafta tarihlerinin hesaplanmasında hem de yayıncıların katılım tarihlerinin doğrulanmasında geçerlidir.

---

## 3. Gelir Türleri

Platformda yayıncıların ürettiği gelir beş kategoriye ayrılır:

| Kategori | Açıklama |
|---|---|
| **Mesaj Geliri** | Metin mesajlaşma ve "burn mesaj" kanalından gelen gelirdir |
| **Oda Hediyesi Geliri** | Yayın odasına verilen sanal hediyelerden gelen gelirdir |
| **Sesli Görüşme Geliri** | Bire bir veya grup sesli görüşmelerden gelen gelirdir |
| **Video Görüşme Geliri** | Video görüşme ve video eşleşmeden gelen gelirdir |
| **Diğer Gelir (1v1 Hediye)** | Yukarıdaki kategorilerin dışında kalan gelirdir |

**Toplam gelir**, bu beş kategorinin toplamıdır.

### 3.1 "Diğer Gelir" Hesaplama Farkı

"Diğer gelir", iki farklı bağlamda hafif farklı hesaplanır:

- **Ajans özet istatistikleri:** `Toplam – Mesaj – Sesli – Video – Oda Hediyesi`
- **Yayıncı detay satırları:** `Toplam – Mesaj – Sesli – Video – Oda Hediyesi – giftAmount`

Bu tutarsızlık, özet ve detay görünümlerinin farklı geliştirilmesinden kaynaklanmaktadır.

### 3.2 Ödüller
Gelirin yanında iki ayrı ödül türü de takip edilir:
- **Yayıncı Ödülü** (Host Reward): Platforma ait bir ödül mekanizması
- **TOP Yayıncı Bonusu** (TOP Host Bonus): Üst performanslı yayıncılara verilen ek ödül; bu bonusu sıfırdan büyük olan yayıncı "TOP Yayıncı" sayılır

---

## 4. Yayıncı Sınıflandırmaları

### 4.1 Aktif Yayıncı
Haftanın toplam geliri sıfırdan büyük olan yayıncıdır.

### 4.2 Yeni Yayıncı
Ajansa katılım tarihi (`bindTime`) ilgili hafta aralığına denk gelen yayıncıdır. Örneğin "1.5-1.11" haftasında 7 Ocak'ta katılan biri o hafta "yeni yayıncı" sayılır. Haftanın başlangıç ve bitiş günleri bu kontrole dahildir.

### 4.3 TOP Yayıncı
O haftaki TOP Host Bonusu sıfırdan büyük olan yayıncıdır.

---

## 5. Seviye Sistemi

Haftalık toplam gelire göre hem ajanslar hem de yayıncılar S'den G'ye kadar derecelendirilir. **Masaüstü ve mobil arayüz farklı eşik değerleri kullanır** (bu, iki arayüzün bağımsız geliştirilmesinden kaynaklanan bir tutarsızlıktır).

### 5.1 Ajans Seviyeleri

| Seviye | Masaüstü Eşiği | Mobil Eşiği |
|---|---|---|
| S | ≥ 100.000.000 | ≥ 5.000.000 |
| A | ≥ 50.000.000 | ≥ 2.000.000 |
| B | ≥ 25.000.000 | ≥ 500.000 |
| C | ≥ 10.000.000 | ≥ 100.000 |
| D | ≥ 5.500.000 | ≥ 50.000 |
| E | ≥ 2.000.000 | ≥ 10.000 |
| F | ≥ 500.000 | ≥ 1.000 |
| G | ≥ 100.000 | ≥ 1 |
| Seviyesiz | < 100.000 | 0 |

### 5.2 Yayıncı Seviyeleri

| Seviye | Masaüstü Eşiği | Mobil Eşiği |
|---|---|---|
| S | ≥ 25.000.000 | ≥ 500.000 |
| A | ≥ 15.000.000 | ≥ 200.000 |
| B | ≥ 7.500.000 | ≥ 50.000 |
| C | ≥ 2.500.000 | ≥ 10.000 |
| D | ≥ 1.000.000 | ≥ 5.000 |
| E | ≥ 500.000 | ≥ 1.000 |
| F | ≥ 100.000 | ≥ 1 |
| G | ≥ 50.000 | — |
| Seviyesiz | < 50.000 | 0 |

---

## 6. Veri Kaynakları

Sistem iki farklı ham veri dosyasını girdi olarak alır.

### 6.1 Haftalık Performans Dosyaları
Excel formatında yüklenir. Her dosya birden fazla sekme içerebilir; her sekme bir haftaya karşılık gelir ve sekmenin adı hafta aralığını gösterir (örnek: "1.5-1.11"). Bir yükleme işleminde en fazla **20 dosya** gönderilebilir.

**Önemli kural:** Sunucuda zaten var olan bir hafta adına sahip sekme **üzerine yazılmaz**; yalnızca yeni hafta adları sisteme eklenir. Var olan hafta verisi, o haftayı içeren yeni bir dosya yüklense bile değişmez.

Her satır bir yayıncının o haftaki verisini içerir:

| Alan | Açıklama |
|---|---|
| `agencyName` | Yayıncının bağlı olduğu ajansın adı |
| `userNo` | Yayıncının platform kullanıcı numarası |
| `userName` | Yayıncının görünen adı |
| `certification` | Sertifikasyon bilgisi |
| `region` | Bölge |
| `bindTime` | Ajansa katılım tarihi (YYYYAAGG formatında sayı, örnek: 20251114) |
| `totalAmount` | Toplam haftalık gelir |
| `msgAmount` | Mesaj geliri |
| `burnMsgAmount` | Burn mesaj geliri (mesaj gelirine dahil edilir) |
| `roomGiftAmount` | Oda hediyesi geliri |
| `voiceAmount` | Sesli görüşme geliri |
| `videoAmount` | Video görüşme geliri |
| `videoMatchAmount` | Video eşleşme geliri (video gelirine dahil edilir) |
| `giftAmount` | Hediye miktarı (yalnızca yayıncı detay hesabında kullanılır) |
| `activeTime` | O haftaki aktif süre — **saniye cinsinden ham sayı**; masaüstünde ham değer, mobilde saate çevrilerek gösterilir |
| `Host Rewards` | Yayıncı ödülü |
| `TOP Host Bonus` | TOP yayıncı bonusu |

### 6.2 Ajans Bilgi Dosyası
"agency" adlı tek bir sekmeden oluşur. Her satır bir ajansı tanımlar:

| Alan | Açıklama |
|---|---|
| `Agency Name` | Ajans adı — haftalık verilerdeki `agencyName` ile **tam karakter eşleşmesi** zorunludur |
| `Country` | Ülke |
| `Agency owner UNO` | Ajans sahibinin platform numarası |
| `Owner whatsapp` | Sahibin WhatsApp numarası |
| `Host Invitation code` | Yayıncıların ajansa katılmak için kullandığı kod |
| `Agency Invitation code` | Ajans davet kodu |
| `Number of hosts` | Toplam yayıncı sayısı |

---

## 7. Kullanıcı Tipleri ve Yetki Sistemi

### 7.1 Admin
- Tüm ajansları görüntüleyebilir
- Haftalık veri ve ajans bilgi dosyalarını yükleyebilir
- Alt hesapları yönetebilir (oluşturma, düzenleme, silme)
- Tüm hesapların şifrelerine erişebilir
- Yüklenen verileri tümden silebilir

### 7.2 Alt Hesap
İki tür kısıtlamayla tanımlanır:
- **Ülke kısıtlaması:** Belirtilen ülkelere ait tüm ajansları görüntüleyebilir
- **Ajans kısıtlaması:** Yalnızca belirtilen spesifik ajansları görüntüleyebilir

Bu iki kısıtlama birlikte kullanılabilir; ülke + spesifik ajans kombinasyonu geçerlidir.

**Otomatik yönlendirme:** Tam olarak 1 ajansa atanmış ve ülke kısıtlaması bulunmayan alt hesap, girişin ardından doğrudan o ajansın panosuna yönlendirilir; ajans seçim ekranı gösterilmez.

Alt hesaplar veri yükleyemez ve diğer hesapları yönetemez.

---

## 8. Kullanıcı Deneyimi Akışları

### 8.1 Oturum Yönetimi
Kullanıcılar hesap adı ve şifre ile sisteme girer. Oturum bilgisi tarayıcıda yerel olarak saklanır; sayfa kapatılıp yeniden açılsa bile oturum devam eder. Kaydedilen oturum bilgisi şunları içerir: giriş yapan kullanıcı, seçili ajans adı, seçili hafta. Yani kullanıcı paneli terk edip geri döndüğünde tam kaldığı noktadan devam eder.

Dil tercihi de yerel olarak saklanır ve bir sonraki girişte otomatik olarak uygulanır. Desteklenen diller: Çince, İngilizce, Türkçe, Arapça, Endonezce.

### 8.2 Admin Akışı

```
Giriş
  └─► Yönetim Ekranı
        ├─► Veri Yükleme (haftalık Excel dosyaları)
        ├─► Ajans Bilgisi Yükleme
        ├─► Hesap Yönetimi (alt hesaplar)
        └─► Ajans Seçimi (tüm ajanslar, ülkeye göre gruplu)
              └─► Ajans Panosu
```

### 8.3 Alt Hesap Akışı (Çok Ajans)

```
Giriş
  └─► Ajans Seçim Ekranı (yalnızca izin verilen ajanslar)
        └─► Ajans Panosu
```

### 8.4 Alt Hesap Akışı (Tek Ajans)

```
Giriş
  └─► Doğrudan Ajans Panosu (seçim ekranı atlanır)
```

---

## 9. Ajans Seçim Ekranı

- Ajanslar **ülkeye göre gruplandırılır**
- Ülkeler, en son yüklenen haftanın toplam gelirine göre **büyükten küçüğe** sıralanır
- Ajanslar da aynı şekilde kendi ülkeleri içinde gelire göre **büyükten küçüğe** sıralanır
- Her ülke grubu sayfalanır (sayfa başına 20 ajans)
- **Ajans adına göre metin araması** yapılabilir
- **Sahip numarasına göre arama:** Arama kutusuna yalnızca rakam girildiğinde sistem, bu numaranın hangi ajans sahibine ait olduğunu sorgular. Eşleşme bulunursa ajans adı ve bir "Git" butonu gösterilir; Enter'a basıldığında veya butona tıklandığında doğrudan o ajansın panosuna gidilir

---

## 10. Ajans Panosu

### 10.1 Üst Bilgi Çubuğu
Pano açıldığında şu bilgiler gösterilir:
- Ajans adı
- Ajans sahibinin platform kullanıcı numarası (tıklanınca panoya kopyalanır)
- Ülke
- Sahibin WhatsApp numarası (tıklanınca panoya kopyalanır)
- Yayıncı davet kodu (tıklanınca panoya kopyalanır)
- Seçili haftanın ajans seviyesi (S-G veya Seviyesiz) ve toplam gelir

### 10.2 Hafta Sekmeleri
Yüklü tüm haftalar sekme olarak gösterilir. Varsayılan olarak **en son hafta** seçilidir. Sekmeye tıklayarak farklı bir haftanın özet verilerine geçilebilir.

### 10.3 Özet Kartlar (Seçilen Hafta)

İlk grup:
- Toplam Gelir
- Yayıncı Ödülü
- TOP Yayıncı Bonusu
- Aktif Yayıncı Sayısı (geliri > 0)
- Yeni Yayıncı Sayısı (o hafta katılan)

İkinci grup:
- Oda Hediyesi Geliri
- Mesaj Geliri
- Sesli Görüşme Geliri
- Video Görüşme Geliri
- Diğer Gelir

### 10.4 Trend Grafikleri
İkiden fazla hafta verisi yüklendiğinde iki ayrı çizgi grafik görünür:

**Yayıncı Trendi:** Aktif yayıncı sayısı ve yeni yayıncı sayısının haftalara göre değişimi

**Gelir Trendi:** Toplam gelir, mesaj geliri, oda hediyesi geliri, sesli/video geliri ve diğer gelirin haftalara göre değişimi. Grafikler gelir değerlerini milyonluk birimde gösterir.

### 10.5 Yayıncı Sıralama Tablosu

**Hafta seçimi:** Tüm yüklü haftalar burada da sekme olarak görünür; sıralama ve yeni yayıncı listesi seçilen haftaya göre güncellenir.

**Üç sekme:**

| Sekme | İçerik |
|---|---|
| Tüm Yayıncılar | Toplam geliri > 0 olan tüm yayıncılar, gelire göre büyükten küçüğe |
| Yeni Yayıncılar | O hafta ajansa katılan yayıncılar, gelire göre sıralı |
| TOP Yayıncılar | TOP Host Bonus değeri > 0 olan yayıncılar |

**Her yayıncı satırında gösterilen bilgiler:**

| Sütun | Açıklama |
|---|---|
| Ad | Yayıncının görünen adı |
| Seviye | S-G rozeti |
| Kullanıcı No | `userNo` (tıklanınca panoya kopyalanır) |
| Sertifikasyon | Sertifikasyon durumu |
| Bölge | Coğrafi bölge |
| Katılım Tarihi | Ajansa bağlanma tarihi (`bindTime`) |
| Toplam Gelir | Haftanın toplam geliri |
| Mesaj Geliri | Mesaj kategorisi geliri |
| Oda Geliri | Oda hediyesi geliri |
| Görüşme Geliri | Sesli + video görüşme toplam geliri |
| Diğer Gelir | Diğer (1v1 hediye) geliri |
| Aktif Süre | Ham sayı olarak (masaüstü) |
| Yayıncı Ödülü | Host Reward |
| TOP Yayıncı Bonusu | TOP Host Bonus |

Sayfalama: Sayfa başına 20 yayıncı.

### 10.6 Yayıncı Geçmiş Araması
Kullanıcı numarası (`userNo`) girilerek yalnızca **seçili ajanstaki** o yayıncının tüm haftalardaki verisi tek tabloda görüntülenir. Aynı kullanıcı numarasına sahip farklı ajanlardaki yayıncılar bu sorguya dahil edilmez.

---

## 11. Hesap Yönetimi (Yalnızca Admin)

Admin, alt hesap oluşturabilir, düzenleyebilir ve silebilir. Her hesap için:
- Kullanıcı adı tanımlanır (oluşturulduktan sonra değiştirilemez)
- Şifre belirlenir (sonradan değiştirilebilir)
- İzin verilen ülkeler seçilir
- İzin verilen ajanslar seçilir — ajans listesi, seçilen ülkelerle otomatik filtrelenir; ülke seçimi yoksa tüm ajanslar listelenir

Admin hesabı silinemez. Şifreler panelde açık metin olarak görünür; hem hesap adı hem de şifre için "Kopyala" butonu mevcuttur.

---

## 12. Veri Yönetimi ve Kalıcılık

### 12.1 Sunucu Tarafı Depolama

| Veri | Kalıcılık | Nasıl Silinir |
|---|---|---|
| Haftalık performans verileri | Sunucu yeniden başlasa da korunur | Yalnızca "Tümünü Temizle" işlemiyle |
| Ajans bilgi verisi | Sunucu yeniden başlasa da korunur | Üzerine yeni bir ajans bilgi dosyası yüklenince güncellenir |
| Kullanıcı hesapları | Sunucu yeniden başlasa da korunur | Admin sildiğinde |

**Önemli:** Yüklenen dosya listesinden bir dosyanın adı silinmesi, o dosyanın verisini sunucudan **kaldırmaz**. Dosya listesi yalnızca görsel bir izleme aracıdır. Sunucu verisini gerçekten silmek için "Tümünü Temizle" işlevi kullanılmalıdır; bu işlem **geri alınamaz** ve sistemdeki tüm haftalık verileri siler.

### 12.2 Tarayıcı Tarafı Depolama

| Veri | Silinme Koşulu |
|---|---|
| Kullanıcı oturumu (giriş + seçili ajans + seçili hafta) | Oturumu kapatınca |
| Dil tercihi | Kullanıcı değiştirinceye kadar kalır |
| Yüklenen dosya adları listesi | "Tümünü Temizle" ile |

---

## 13. Mobil Arayüz

Masaüstü ile tamamen aynı iş mantığını ve veri hesaplamalarını paylaşır; arayüz mobil ekrana uygun biçimde sadeleştirilmiştir. Üç sekme yapısıyla çalışır:

- **Gösterge Paneli:** Özet kartlar + trend grafikler + hafta seçimi
- **Sıralama:** Yayıncı sıralama tablosu ve `userNo` ile arama
- **Hesaplar:** Yalnızca admin için hesap listesi; düzenleme özelliği yoktur, yalnızca görüntüleme yapılabilir

Mobilde yayıncı araması tek bir haftanın verisi yerine o haftaki anlık bilgiyi döndürür (masaüstündeki gibi tüm hafta geçmişi yerine).

---

## 14. Temel İş Kuralları Özeti

1. Bir yayıncı, sistemde `agencyName + userNo` çiftiyle tanımlanır. Aynı `userNo` farklı ajanlarda ayrı yayıncılar olarak işlenir.
2. Yeni yayıncı tespiti `bindTime` alanına dayalıdır; bu alan platformun kayıt tarihini içerir.
3. Hafta tarih sınırları hesaplamalarında başlangıç ve bitiş günleri dahildir.
4. Ajans seçim listesindeki sıralama her zaman **en son yüklenen haftanın** gelirine göre yapılır.
5. Gelir sayıları tam sayıya yuvarlanır (küsuratsız gösterilir).
6. Yayıncı arama yalnızca **seçili ajans** kapsamında çalışır.
7. Ajans bilgi dosyasındaki `Agency Name` ile haftalık verilerdeki `agencyName` büyük/küçük harf dahil **tam eşleşme** gerektirir.
8. Var olan bir haftanın verisi, aynı hafta adını içeren yeni bir dosya yüklense bile **değişmez**.
9. Sistem yalnızca **2025-2026 sezonu** için doğru çalışır; yıl hesaplaması Aralık = 2025, diğerleri = 2026 kuralıyla sabittir.
10. Seviye hesaplamaları **seçili haftanın** toplam gelirine göre yapılır, tüm sezonun değil.
11. Masaüstü ve mobil arayüzler seviye eşikleri açısından birbirinden farklıdır; yeni bir altyapıya geçişte bu eşiklerin birleştirilmesi önerilir.
