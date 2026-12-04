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
| Skrivna ur koden, före lagningen | 20 | 20 | 0 |
| Skrivna ur specen, före lagningen | 30 | 21 | 9 |
| Skrivna ur specen, efter lagningen | 30 | 30 | 0 |

Efter kodlagningen blev tre av testerna ur koden röda:
17 gröna och 3 röda. De hade låst fast implementationens felaktiga
rastgräns och avrundning. Vi skrev om deras förväntningar och namn
utifrån specifikationen.

**Ett genererat test vi strök eller skrev om, och varför:**

Testet för exakt 15 km förväntade 225 minuter utan rast.
Vi ändrade förväntningen till 255 minuter och namnet till att
rast ingår även vid exakt 15 km. Det gamla testet bekräftade
ett fel i implementationen i stället för det önskade beteendet.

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
