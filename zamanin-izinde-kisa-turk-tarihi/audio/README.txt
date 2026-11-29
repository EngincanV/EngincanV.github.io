Zamanın İzi — dönem müzikleri (public/audio)

Her çağın çalma listesi src/data/eras/<çağ>.ts içindeki `playlist` alanında tanımlıdır.

[Çağ 0: Mitoloji & Çağ 1: Göktürk]
- argimak-attar.mp3        (mevcut)
- calghan-ay.mp3           (mevcut)
- dombra.mp3               (mevcut)

[Çağ 2: Büyük Selçuklu]
- selcuklu-nevbet.mp3      (mevcut)
- horasan-kervani.mp3      (EKSİK — yerine "kopuz_bozkir" sentez parçası çalar)
- ney-ve-rebap.mp3         (EKSİK — yerine "ney_rebap" sentez parçası çalar)

[Çağ 3: Osmanlı Devleti]
- mehter-hucum.mp3         (mevcut)
- dede-efendi-hicaz.mp3    (mevcut)
- tanburi-cemil-longa.mp3  (mevcut)

[Çağ 4: Türkiye Cumhuriyeti]
- onuncu-yil-marsi.mp3     (mevcut)
- izmir-marsi.mp3          (mevcut, ~16 sn — en az 48 sn dolana kadar tekrar eder)
- genclik-ve-istiklal.mp3  (mevcut, ~14 sn — en az 42 sn dolana kadar tekrar eder)

Yedek (sentez) davranışı:
- Bir parçanın dosyası yoksa veya yüklenemezse, `fallbackSynth` alanındaki WebAudio
  önayarı çalınır (ney_rebap, kopuz_bozkir, nevbet, mars) ve oynatıcıda "(sentez)" yazar.
- `fallbackSynth` yoksa parça atlanır; listedeki hiçbir parça çalınamazsa oyun
  "Sessiz Mod" ile hatasız devam eder (sonsuz deneme döngüsü yoktur).
- Eksik bir MP3'ü aynı adla bu klasöre eklemeniz yeterlidir; dosya varsa her zaman
  gerçek kayıt sentezin önüne geçer.
- Kısa kayıtlar `minPlaySeconds` (varsayılan 45 sn) dolana kadar döngüde çalar.
