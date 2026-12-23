# Karanlık Arşiv — günlük Shorts hattı

Kanal: Karanlık Arşiv (@karanlikarsivkanal, UCKvhOTzT4UC_lZyDl8Id3sg). Türkçe tarih/gizem Shorts. Bu klasör her gün 2 Short üretip yüklemek için gereken her şeyi içerir.
Özgür'ün kalıcı talimatı (6 Aralık 2026): "Her gün 2 short oluştur ve Karanlık Arşiv'de paylaş." Yükleme ve zamanlama bu talimatla önceden onaylıdır.

## Format (kanıtlanmış kurallar)
- **20–25 sn** (Özgür 23 Aralık; önceki 28–33 sn), 1080x1920, 30 fps. Ses 0. saniyede başlar.
- **İlk 1,5 saniye:** seslendirmenin ilk cümlesi doğrudan şok bilgi/soru olsun (ör. "Bir padişah beş gün sonra ölü bulundu."); giriş, bağlam, "Bu cami..." tarzı tanıtım yok. İlk karede uzun başlık yerine tek büyük kelime ya da sayı (altın) + en fazla 4 kelimelik beyaz soru; ilk karede hareket (zoom/damga) olsun.
- Döngü: son cümle ilk cümleye bağlanır ("Çünkü bu cami..." → "Bu cami..."); son kare ilk kareyle aynı çerçeve + hook.
- Karanlık estetik: koyu zemin, altın #d8b46a, kırmızı #e0533d. Logo outrosu YOK.
- Görseller yalnız LoC arşiv fotoğrafları (TOPICS.md) + kodla çizilen grafikler. Kesik baş/kan gibi şiddet görseli yok.
- Rivayet olan kısım seslendirmede "rivayete göre / anlatılana göre" ile söylenir. Her sayı ve tarih web aramasıyla doğrulanır.

## Bir video nasıl yapılır
1. Konu: **Yalnız tanınmış bir isim/yer + ölüm, sır, efsane ya da skandal** (Özgür 23 Aralık). Mimari/bina ayrıntısı, çeşme yazısı, ad kökeni gibi konular YAPILMAZ. Kanıt (25 Kas–22 Ara, YouTube Analytics): en iyiler Yılanlı Sütun başları 2.080, Fatih zehirlendi mi 2.016, 6 minare 1.721, Kız Kulesi 1.641; en kötüler ebced/tek kelime 93, Beylerbeyi'nde Abdülhamid 8, Fatih Camii 180, Beyazıt Kulesi 442. Videoların çoğu ~1.000'de takılıyor, izleyicilerin ~2/3'ü ilk saniyelerde kaydırıyor. TOPICS.md "Aday konular"dan ya da yeni bir Osmanlı/İstanbul/Anadolu gizemi seç; "Yayınlanan" listesindekileri tekrarlama. WebSearch ile 2+ kaynaktan doğrula (TDV İslâm Ansiklopedisi tercih).
2. Görsel: tile.loc.gov'dan indir, caption'ı oku, kenarı kırp → <proj>/film/tex/<ad>.jpg. Odak noktaları için ızgaralı kopya çıkarıp bak.
3. Metin (**~300–360 karakter** ElevenLabs, ~280–320 Piper; hedef 20–25 sn): Şok hook cümlesi + 1 tarih + çatışma + çözüm/gizem + "Peki ...? Çünkü <ilk cümlenin başı>...". Başa "[gizemli, alçak sesle]" etiketi. Sayılar yazıyla.
4. Ses: ElevenLabs creative_generate_speech — voice_id J17lijyP1BHYcM7ld0Rg (Adam), model eleven_v4, generations_count 1, flow_id mDwrLY4McJSXkvRxF1kg. Önce account_get_usage: kalan karakter < 600 ise aşağıdaki Piper yedeğine geç (videoyu atlama). Özgür 23 Aralık 2026'da ElevenLabs Starter paketi aldı (aylık ~30.000 karakter, her ayın 23'ünde yenilenir). Tamamlanınca creative_get_generations ile preview_url'i curl ile <proj>/voice.mp3'e indir.
   **Piper yedeği (Özgür'ün kararı, 11 Aralık 2026):** ElevenLabs'ta kalan karakter < 600 ise videoyu ATLAMA; Piper ile seslendir (ücretsiz, yerel). Ses: tr_TR-dfki-medium (setup.sh indirir, /home/claude/ext/piper/tr.onnx).
   - Metne köşeli parantezli ton etiketi koyma. Sayılar yazıyla. Piper'ın zorlandığı kelimelerden kaçın (ör. "Bâb-ı Hümâyun'u", "miraslar" yanlış okundu): whisper çıktısında yanlış duyulan kelime varsa metni sadeleştirip yeniden üret.
   - `piper -m /home/claude/ext/piper/tr.onnx --length-scale 1.18 --sentence-silence 0.4 -f raw.wav < script.txt` (Özgür 20 Aralık: Piper sesi kötü/hızlı geldi → daha yavaş ve sakin; metni ~280–320 karaktere kısalt ki 25 sn'yi geçmesin)
   - `ffmpeg -i raw.wav -af "asetrate=22050*0.94,aresample=22050,atempo=1.0638,equalizer=f=150:t=q:w=1:g=3,acompressor=threshold=-20dB:ratio=3" -b:a 192k voice.mp3`
   - retime_gen.py tempoyu 1.0 ile başlat (Piper zaten hızlı). Açıklamada "Seslendirme: Piper (yapay ses)" yaz.
   - ElevenLabs kotası yenilenince (Starter: her ayın 23'ü) yeniden ElevenLabs'a dön.
   - faster-whisper'a dosya yolu değil numpy dizi ver (soundfile ile oku); yoksa av sürüm hatası verir.

5. Kelime zamanları: ffmpeg ile 16 kHz mono wav → faster-whisper small (language tr, word_timestamps) → <proj>/words.json [[start,end,word],...].
6. <proj>/fix.json: whisper hatalarını düzelt ({"merge":[[["yanlış","kelimeler"],["doğru","kelimeler"]],...]}); sonra `python3 pipeline/retime_gen.py <proj> 1.1` (süre 25 sn'yi geçerse tempo 1.12–1.15 ya da metni kısalt). Çıktı film/timeline.json ve v_fast.wav.
7. Sahneler: examples/*/scenes.js'i kopyala ve yeni konuya uyarla (TIMES satırındaki T('kelime') adları timeline'daki kelimelerle birebir olmalı). Sonra `python3 pipeline/build.py <proj>`.
8. Kontrol: `node /home/claude/ext/lemo-opuscar/core/render/still.mjs <proj>/film 0 5 10 15 20 25 <son> --out <proj>/st --size 1080x1920`, kareleri bir sayfada birleştirip Read ile bak (taşan yazı, boş sahne, yanlış odak). Düzelt.
9. Ses miksi: mix_template.py'yi <proj>/mix.py'ye kopyala, `fx` ve `ding` satırlarını yeni kelimelere göre değiştir. Geçişlerde "hışş" (sweep) sesi KULLANMA (Özgür 20 Aralık); `cuts` artık miksde kullanılmıyor, `python3 mix.py` (cwd = proj).
10. Video: `node /home/claude/ext/lemo-opuscar/core/render/video.mjs <proj>/film --fps 30 --workers 4 --size 1080x1920 --out <proj>/out/v.mp4`, sonra
    `ffmpeg -i out/v.mp4 -i mix.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart -shortest <ad>.mp4` (< 90 MB).
11. mp4'ü repo köküne koy, videolar dalına commit + push (yazar Claude, noreply@anthropic.com).

## Yükleme (vidIQ, ücretsiz plan günde 3 YouTube yüklemesi)
- vidiq_video_upload url = https://raw.githubusercontent.com/ozgurcelebii47/Karanlik-arsiv/videolar/<ad>.mp4
- vidiq_social_post_draft_create: platformAccountId UCKvhOTzT4UC_lZyDl8Id3sg, title "<Merak sorusu>? #shorts" (≤ 70 karakter), privacyStatus public, publishAt <tarih>T12:30:00+03:00 veya T17:30:00+03:00, categoryId 27, 8 etiket, açıklama = 2–3 cümle özet + "Sence ...? Yorumlara yaz 👇" + Kaynak + "Görsel: <fotoğrafçı>, Library of Congress Prints & Photographs Division." + "Seslendirme: ElevenLabs" (Piper ise "Seslendirme: Piper (yapay ses)") + hashtagler.
- vidiq_social_post_publish (Özgür'ün kalıcı talimatıyla onaylı), sonra vidiq_social_post_status completed olana kadar kontrol.
- Altyazı/duraklama gibi ücretli vidIQ "polish" önerilerini kullanma.
- LOG.md'ye "tarih | saat | başlık | video ID" ekle, TOPICS.md "Yayınlanan" listesine konuyu ekle, push.
