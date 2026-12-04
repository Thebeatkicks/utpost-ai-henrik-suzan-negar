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


**Det vi hittade i PR B som modellen inte tog upp:**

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
| Jobbet som blev rött | Kvalitet i PR E. `npm run codegen` felade: `Cannot query field "distanceM" on type "Tour"` (`HomeView.vue` och `ToursView.vue`). Säkerhet var också rött, men det är rött redan i mallen. |
| Modellens förklaring, i en mening | Klientens frågor efterfrågar `distanceM` på `Tour`, men schemat har inte det fältet, så codegen stoppade. |
| Stämde den? | Delvis. Den pekade ut rätt fel och rätt filer. Dess första gissning om orsaken var fel väg (att fältet lagts till i klienten), medan API:et i själva verket döpte om fältet till `distanceMeters`. Att fältet kan ha bytt namn nämnde den bara som en av flera möjligheter. |
| Det vi behövde veta som inte stod i loggen | Att PR:en döpte om fältet i API:ets `schema.js` och `resolvers.js`, och att klientens frågor inte uppdaterades i samma PR. Loggen visar bara var felet märktes, inte vad som ändrades. |

Första körningen förklarade fel jobb (Säkerhet i stället för Kvalitet), eftersom loggen innehöll två röda jobb och skriptet bara skickar de sista 60 000 tecknen. Kvalitet klipptes bort. Vi filtrerade loggen till Kvalitet och körde igen.

## Duellen
### Negar, Suzan, Isaias
| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
|---|---|---|
| Vi skickar turens längd i meter (`distanceM`) till `walkingMinutes`, som väntar kilometer, så gångtiden blir 1 000 gånger för stor. | Nej. Den kommenterade samma rad, men om något annat (`?? 'lätt'`). | Ja, Yasmins team, med `gh pr diff 5` och genom att testa funktionen. | Nej| Ja|

**Varför hittade, eller missade, modellen det?**
Diffen visar inte att `walkingMinutes` räknar i kilometer. Det står i `duration.ts`, som inte ingår i diffen, och båda värdena är `number`. Människan öppnade filen runt ändringen och kontrollerade enheten.

### Yasmin, Ella, Henrik
| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
|---|---|---|
| Låta höjden 0 meter visas som saknad| Ja| Ja|

**Varför hittade, eller missade, modellen det?**Modellen hittade felet. Hela felet syntes i diffen: ?? byttes till ||, och det är en känd fallgrop i JavaScript att || behandlar 0 som falskt. Raden under, som inte ändrades, använde fortfarande ?? för heart_rate, så det fanns något att jämföra med. Granskarens instruktion ber dessutom uttryckligen modellen att leta efter buggar kring null och undefined. Modellen behövde därför inte se någon annan fil för att förstå felet.