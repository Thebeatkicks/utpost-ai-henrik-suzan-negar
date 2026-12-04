# Utvärdering av AI-verktygen (labb v.49)

*Fylls i under labben, en rad i taget. Det här är det ni visar vid avcheckningen. Tre sätt att använda en språkmodell i flödet: den granskar, den skriver tester, den förklarar ett rött jobb. För vart och ett: vad gjorde den, och var hade den fel eller kunde inte veta?*

**Träff** = rätt och värt att åtgärda · **Miss** = fel, eller rätt men oviktigt · **Oavgjord** = kräver något modellen inte kan se (resten av repot, databasen, era beslut): en människa måste avgöra.

## 1. Granskningen

| PR | Punkt ur kommentaren (kort) | Träff / miss / oavgjord | Varför |
|---|---|---|---|
| A · Redigera anteckningar | | | |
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
| Jobbet som blev rött | |
| Modellens förklaring, i en mening | |
| Stämde den? | |
| Det vi behövde veta som inte stod i loggen | |

## Duellen

| Vårt planterade fel (en mening) | Hittade granskaren det? | Hittade motståndarparet det? |
|---|---|---|
| Låta höjden 0 meter visas som saknad| Ja| Ja|

**Varför hittade, eller missade, modellen det?**
Modellen hittade felet. Hela felet syntes i diffen: ?? byttes till ||, och det är en känd fallgrop i JavaScript att || behandlar 0 som falskt. Raden under, som inte ändrades, använde fortfarande ?? för heart_rate, så det fanns något att jämföra med. Granskarens instruktion ber dessutom uttryckligen modellen att leta efter buggar kring null och undefined. Modellen behövde därför inte se någon annan fil för att förstå felet.
