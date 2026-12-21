# PracticeLens – plan treści na 2 tygodnie (krótkie klipy)

Kanały: **Instagram Reels, TikTok, YouTube Shorts** (bez LinkedIn). Język treści: angielski. Rynki: UK, AU, NZ, US.
Odbiorca: właściciel/manager gabinetu fizjoterapii, chiropraktyki lub osteopatii, który używa Cliniko.

## 0. Stan produktu i zasady uczciwości

- Dodatek **nie przeszedł jeszcze weryfikacji Google** i nie jest w Marketplace. Nie mówimy „Install now from Google Workspace Marketplace”.
  CTA zawsze prowadzi na stronę: **https://barpiecz.github.io/practicelens-site/** („early access / see how it works”).
- Wersja Pro ($15/mies.) nie ma jeszcze aktywnej płatności (brak konfiguracji Polar). Funkcje Pro pokazujemy z dopiskiem na ekranie **„Pro feature”**, bez „buy now”.
- Wszystkie nagrania tylko z **testowego konta Cliniko** (dane z `seed.py`). Żadnych danych pacjentów, żadnych prawdziwych klinik.
- **Bez fałszywych opinii**, wymyślonych klientów, liczb „+30% revenue” itp. Mówimy tylko, co dodatek robi.
- Klucz API zawsze zamazany (blur w Kdenlive) lub wklejony poza kadrem.
- Nie obiecujemy oficjalnego partnerstwa z Cliniko. W opisie: „Works with the Cliniko API. Not affiliated with Cliniko.”

Funkcje, na których bazują klipy (z `Code.gs`):
| Funkcja | Plan |
|---|---|
| Appointments by practitioner and month | Free |
| Revenue by practitioner and month (+ wykres przychodu/miesiąc) | Pro |
| New and returning patients by month | Pro |
| Report builder: no-show rate, cancellation rate, booked hours, average invoice… (grupowanie: miesiąc / terapeuta / typ wizyty) | Pro |
| Import all reports, automatic refresh | Pro |
| Klucz tylko w UserProperties, dane idą z Cliniko prosto do arkusza, raporty tylko z liczbami zbiorczymi | wszystkie |

## 1. Nagrywanie i montaż (OBS + Kdenlive)

**OBS**
- Kanwa i wyjście **1080×1920** (pion), 30 fps, nagrywanie do MKV (potem remux do MP4: Plik → Remux Recordings).
- Źródło: przechwytywanie okna przeglądarki; okno ustaw ok. 1080×1350, zoom przeglądarki 125–150%, żeby tabela była czytelna na telefonie. Nad i pod oknem zostaje miejsce na tekst.
- Przed nagraniem: tryb incognito/osobny profil, schowaj zakładki, rozszerzenia i e-mail konta Google (lub użyj konta testowego).
- Kursor: powiększony, ruchy wolne. Nagrywaj każdy krok osobno (łatwiej ciąć).

**Kdenlive**
- Projekt 1080×1920, 30 fps.
- Ścieżki: V1 nagranie, V2 tekst (Title clip), V3 strzałki/podświetlenia, A1 lektor lub muzyka bez praw autorskich (np. YouTube Audio Library – pobierz plik; na TikTok/IG można też dodać dźwięk z biblioteki aplikacji).
- Hook: pierwsze 2 s to **gotowy wynik** (wykres/tabela) + duży tekst. Dopiero potem „jak to zrobić”.
- Tekst na ekranie: biały, gruby, czarny obrys, max 6–7 słów na planszę, w środkowej części ekranu (górne 15% i dolne 25% zasłania interfejs aplikacji).
- Przyspieszanie nudnych momentów (ładowanie danych): Speed 200–400% albo cięcie z planszą „~10 s later”.
- Napisy do lektora: Kdenlive → Napisy (lub wpisane ręcznie). Ok. 85% ludzi ogląda bez dźwięku.
- Eksport: MP4 H.264, 1080×1920, ~10 Mb/s, AAC. Ostatnia plansza (2 s): logo + „practicelens – link in bio”.
- Bez muzyki z prawami (np. hity) – YouTube Shorts może zablokować.

## 2. Scenariusze (5 klipów)

### Klip 1 – „Your year in one sheet” (30 s) – Revenue report (Pro)
| Czas | Obraz | Tekst na ekranie / lektor |
|---|---|---|
| 0–2 s | Gotowy wykres „Revenue per month” w Sheets | **„Your clinic's 2026 revenue. One click.”** |
| 2–6 s | Arkusz pusty → Extensions → PracticeLens → Open | „Google Sheets + Cliniko” |
| 6–12 s | Panel boczny: wybór „Revenue by practitioner and month”, 12 months, Run | „Pick report → 12 months → Run” |
| 12–20 s | Tabela się wypełnia (przyspieszone) | „Revenue per practitioner, per month” |
| 20–26 s | Zoom na wykres | „Chart built automatically” |
| 26–30 s | Plansza końcowa | „Early access → link in bio” · „Pro feature · test data” |

Lektor (opcjonalnie): „Here's a whole year of clinic revenue, split by practitioner. It came straight from Cliniko into Google Sheets in one click. No CSV exports, no copy-paste.”

### Klip 2 – „Who has the most no-shows?” (35 s) – Report builder (Pro)
| Czas | Obraz | Tekst |
|---|---|---|
| 0–2 s | Tabela z kolumnami No-show rate / Cancellation rate, podświetlona najwyższa wartość | **„No-show rate per practitioner. From Cliniko.”** |
| 2–10 s | Panel → Report builder → źródło: Appointments | „Source: Appointments” |
| 10–17 s | Grupowanie: Practitioner (+ Month) | „Group by practitioner” |
| 17–24 s | Pola: Booked, Attended, Did not arrive, No-show rate, Cancellation rate → Save → Run | „Pick the numbers you care about” |
| 24–31 s | Wynik, strzałka na kolumnie No-show rate | „Saved – re-run any time” |
| 31–35 s | Plansza końcowa | „Pro feature · test data · link in bio” |

### Klip 3 – „New vs returning patients” (25 s) – Patients report (Pro)
| Czas | Obraz | Tekst |
|---|---|---|
| 0–2 s | Tabela: Month / New / Returning | **„Are you getting new patients – or just rebooking old ones?”** |
| 2–9 s | Panel → „New and returning patients by month” → Run | „One report” |
| 9–18 s | Przewijanie tabeli, podświetlenie miesiąca z największą liczbą nowych | „Counts only. No patient names.” |
| 18–25 s | Plansza końcowa | „practicelens – link in bio” |

### Klip 4 – „Is my Cliniko data safe?” (25 s) – prywatność (wszystkie plany)
| Czas | Obraz | Tekst |
|---|---|---|
| 0–2 s | Prosta grafika: Cliniko → Google Sheets (strzałka), przekreślony „server” | **„Where does your Cliniko data go?”** |
| 2–9 s | Wklejenie klucza w panel (klucz zamazany) → Connected | „Your API key stays in your Google account” |
| 9–16 s | Grafika lub tekst | „Data goes straight from Cliniko to YOUR sheet. No PracticeLens server.” |
| 16–21 s | Fragment raportu | „Reports = totals, not patient records” |
| 21–25 s | Plansza końcowa | „Read the privacy policy → link in bio” |

Uwaga: wszystko zgodne z kodem (UserProperties, brak własnego serwera, liczby zbiorcze). Nie mówimy „GDPR compliant/HIPAA compliant” – to nie zostało formalnie potwierdzone.

### Klip 5 – „Free: appointments report in 15 seconds” (15–20 s) – plan Free
| Czas | Obraz | Tekst |
|---|---|---|
| 0–2 s | Tabela wizyt per terapeuta i miesiąc | **„Free Cliniko report in Google Sheets”** |
| 2–10 s | Panel → Appointments by practitioner and month → Run | „Appointments per practitioner, per month” |
| 10–15 s | Wynik | „Free plan” |
| 15–18 s | Plansza końcowa | „Early access → link in bio” |

Opcjonalny klip 6 (jeśli starczy czasu): „Auto-refresh” (Pro) – włączenie automatycznego odświeżania, 15 s.

## 3. Opisy i hashtagi

Link w bio na wszystkich kontach: `https://barpiecz.github.io/practicelens-site/`. Na YouTube Shorts link można dać w opisie (klikalny tylko na komputerze), więc i tak dopisz „link in bio / channel”.

Stała stopka (do każdego opisu):
> Test data only. Works with the Cliniko API, not affiliated with Cliniko. Early access – not yet on Google Workspace Marketplace.

**Klip 1**
- IG/TikTok: `Your whole year of clinic revenue, by practitioner, straight from Cliniko into Google Sheets. No CSV exports. 📊 Early access: link in bio.`
- YT Shorts (tytuł): `Cliniko revenue report in Google Sheets in one click`
- Hashtagi: `#cliniko #physiotherapy #clinicowner #privatepractice #googlesheets #practicemanagement #physio`

**Klip 2**
- IG/TikTok: `Which practitioner has the most no-shows? Build your own Cliniko report in Google Sheets: no-show rate, cancellations, booked hours. Link in bio.`
- YT: `No-show rate per practitioner from Cliniko (Google Sheets)`
- Hashtagi: `#noshows #cliniko #physiotherapy #chiropractor #clinicmanagement #googlesheets #smallbusiness`

**Klip 3**
- IG/TikTok: `New patients or the same ones rebooking? See it month by month from your Cliniko data. Counts only, no patient names. Link in bio.`
- YT: `New vs returning patients – Cliniko report in Google Sheets`
- Hashtagi: `#newpatients #physiotherapy #osteopathy #chiropractic #cliniko #practicegrowth #clinicowner`

**Klip 4**
- IG/TikTok: `Where does your Cliniko data go when you use PracticeLens? Straight into your own Google Sheet. Your API key stays in your Google account. Privacy policy: link in bio.`
- YT: `Is it safe to connect Cliniko to Google Sheets?`
- Hashtagi: `#dataprivacy #cliniko #physiotherapy #clinicowner #healthtech #googlesheets`

**Klip 5**
- IG/TikTok: `Free Cliniko report in Google Sheets: appointments per practitioner, per month. Takes 15 seconds. Link in bio.`
- YT: `Free Cliniko appointments report in Google Sheets`
- Hashtagi: `#cliniko #physio #chiro #osteo #googlesheets #clinicowner #free`

Zasady: 3–7 hashtagów, nie więcej; na YouTube dodaj `#Shorts` na końcu opisu. Przypnij pierwszy komentarz: „Questions about Cliniko reports? Ask here 👇”.

## 4. Harmonogram

Teraz trwa okres świąteczny (słabe zasięgi). Propozycja: **22.12–3.01 nagranie i montaż**, publikacja **4–17.01.2027** – początek roku to naturalny moment na „podsumowanie 2026”, co pasuje do klipu 1.

Godziny (czas polski, CET):
- **09:00** – UK rano (08:00), AU/NZ wieczorem (19:00–21:00).
- **18:00** – US Wschód w porze lunchu (12:00), UK wieczór (17:00).

Ten sam klip publikuj na IG, TikTok i YT tego samego dnia (do 30 min odstępu), bez znaku wodnego TikToka (eksportuj z Kdenlive, nie pobieraj z TikToka).

| Data | Godz. | Klip |
|---|---|---|
| pn 4.01 | 09:00 | 1 – Your year in one sheet |
| śr 6.01 | 18:00 | 5 – Free appointments report |
| pt 8.01 | 09:00 | 4 – Is my data safe? |
| ndz 10.01 | 18:00 | Repost najlepszego z tygodnia na IG Stories (bez nowego klipu) |
| wt 12.01 | 18:00 | 2 – No-show rate |
| czw 14.01 | 09:00 | 3 – New vs returning |
| sob 16.01 | 09:00 | Wersja B najlepszego klipu (inny hook, ten sam materiał) |
| ndz 17.01 | – | Podsumowanie wyników (sekcja 5) |

Dziennie ok. 15 min: odpowiedzi na komentarze w ciągu pierwszej godziny po publikacji.

## 5. Mierzenie efektów (bez płatnych narzędzi)

1. **Linki z UTM** (różny link per kanał, w bio):
   - `https://barpiecz.github.io/practicelens-site/?utm_source=instagram&utm_medium=social&utm_campaign=jan27`
   - `...?utm_source=tiktok&utm_medium=social&utm_campaign=jan27`
   - `...?utm_source=youtube&utm_medium=social&utm_campaign=jan27`
   Strona na GitHub Pages nie ma analityki. Najprostsza darmowa opcja: **GoatCounter** (darmowy dla małych stron, bez cookies – nie wymaga bannera) lub Cloudflare Web Analytics. Do dodania na stronie przed 4.01 (osobne zadanie, wymaga decyzji i wpisu w polityce prywatności).
   Bez analityki: liczba kliknięć linku w bio z statystyk IG/TikTok.
2. **Arkusz Google „Content tracker”** – jeden wiersz na klip i kanał, uzupełniany po 48 h i po 7 dniach:
   `Data | Klip | Kanał | Wyświetlenia | Śr. czas oglądania / % obejrzenia | Polubienia | Komentarze | Zapisania | Udostępnienia | Obserwujący +/- | Kliknięcia w link | Wizyty na stronie (UTM)`
   Dane z wbudowanych statystyk: IG (konto profesjonalne → Insights), TikTok (konto Business/Creator → Analytics), YouTube Studio → Analytics.
3. **Co porównywać**
   - Hook działa, jeśli **>60% ogląda dłużej niż 3 s** (YT: „Stayed to watch”, TikTok: retencja).
   - Temat działa, jeśli ma najwięcej **zapisań + udostępnień** na 1000 wyświetleń.
   - Cel kampanii: wizyty na stronie i zapisy do early access, nie same wyświetlenia.
4. **17.01 – decyzja**: 2 najlepsze tematy → po 2 nowe warianty na kolejne 2 tygodnie; najsłabszy temat odpada.

## 6. Checklista przed publikacją
- [ ] Tylko dane testowe, brak nazwisk pacjentów, klucz API zamazany.
- [ ] Na ekranie „Pro feature” przy funkcjach Pro.
- [ ] Bez słów „install from Marketplace”, „compliant”, bez opinii klientów.
- [ ] Stopka „not affiliated with Cliniko / early access” w opisie.
- [ ] Link w bio z UTM ustawiony na wszystkich 3 kontach.
