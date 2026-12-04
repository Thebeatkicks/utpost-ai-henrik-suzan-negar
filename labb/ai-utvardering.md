# Utvärdering av AI-verktygen (labb v.49)

*Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?*

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR | Punkt ur kommentaren (kort) | Träff / miss / oavgjord | Varför |
|---|---|---|---|
| A | Ägarkontroll saknas | Träff | requireUser kräver inloggning, men UPDATE-frågan kontrollerar bara turens id. Den kontrollerar inte att turen tillhör användaren. |
| A | Användartext renderas med v-html | Träff | Anteckningarna renderas som HTML utan synlig sanering. Det skapar risk för lagrad XSS. Textinterpolation och CSS för radbrytningar undviker att anteckningar tolkas som HTML. |
| A | Validering av notes saknas | Träff, med reservation | Den nya routen saknar kontroll av typ och längd. Befintligt schema tillåter dock null och har maxlängden 2000 tecken. Modellens antydan att null alltid är fel stämmer därför inte med befintliga regler. |
| A | Fel kan visas som lyckad sparning | Träff | put kontrollerar inte res.ok. Ett JSON-felsvar kan därför behandlas som ett lyckat svar och saveNotes visar ändå Sparat. Fel från nätverket fångas inte heller där. |
| A | Sparat står kvar efter ändring | Träff | saved sätts till true efter sparning men återställs inte när draft ändras. Bekräftelsen kan därför gälla en äldre version av texten. |
| A | Textfältet saknar label | Träff, med reservation | En tydlig label behövs; placeholdern försvinner när man skriver. Modellens påstående om tillgängligt namn är för kategoriskt: placeholder kan användas som reservnamn i vissa kombinationer av webbläsare och hjälpmedel. |
| A | Sparbekräftelsen annonseras inte | Träff | Bekräftelsen saknar role="status" eller aria-live. Det finns därför ingen uttrycklig mekanism för att meddela uppdateringen till skärmläsare. |
| B · Total och sortering | | | |
| B | sort() ändrar ursprungslistan | Träff | Arrayen sorteras på plats. När sorteringen stängs av återställs inte serverns ursprungliga ordning. |
| B | Sorteringsrubriken saknar tangentbordsstöd | Träff | Klickhanteringen ligger på th utan en knapp. En knapp ger tangentbordsstöd och aria-sort kan förmedla sorteringsläget. |

**Vår granskning av PR B före pipelinekommentaren, med stöd av Codex:**

Med stöd av Codex upptäckte vi att totalsumman omvandlas från meter
till kilometer två gånger: först i totalKm och sedan i formatKm.
Exempelvis visas totalt 10 000 meter som 0 km efter avrundning,
i stället för 10 km.

Pipelinegranskningen tog inte upp detta. Vi kontrollerade definitionen
av formatKm i client/src/lib/tours.ts, som förväntar sig meter.
Den definitionen ingick inte i diffen som modellen fick se.
Det kan förklara missen, men vi kan inte säkert veta varför den missades.

## 2. Testgenereringen

| | Antal tester | Gröna | Röda |
|---|---|---|---|
| Skrivna ur koden (`duration.ai.test.ts`) | | | |
| Skrivna ur specen (`duration.spec.test.ts`), före lagningen | | | |
| Skrivna ur specen, efter lagningen | | | |

**Ett test som var rött av rätt skäl, och vad som var fel i koden:**

**Ett genererat test vi strök eller skrev om, och varför:**

## 3. Felanalysen

| | |
|---|---|
| Jobbet som blev rött | |
| Modellens förklaring, i en mening | |
| Stämde den? | |
| Det vi behövde veta som inte stod i loggen | |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
|---|---|---|
| | | |

**Varför hittade, eller missade, modellen det?**
