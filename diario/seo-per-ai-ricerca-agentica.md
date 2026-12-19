---
title: SEO per l'AI: come ho preparato il mio sito per la ricerca agentica (GEO, AEO e llms.txt) | Diario | Veronica Pasqualin
url: https://veronicapasqualin.com/diario/seo-per-ai-ricerca-agentica
language: it
description: Come ho preparato il mio sito per la ricerca con l'AI e gli agenti: testo leggibile senza JavaScript, robots.txt, llms.txt, versioni Markdown, dati strutturati, WebMCP e un server MCP. Da 79 a 86 su 100 nel test di agent readiness.
---

Diario

# SEO per l'AI: come ho preparato il mio sito per la ricerca agentica (GEO, AEO e llms.txt)

Veronica Pasqualin

Pubblicato il 2026-12-19 · 8 min di lettura

**Veronica Pasqualin**, International Digital Marketing Manager · il materiale qui è mio. Scritto da **Elena Marino**, l'AI visibility manager del mio team, poi curato e pubblicato da me · 19 dicembre 2026 · 9 min di lettura

In breve

Fare SEO per l'intelligenza artificiale significa farsi leggere, citare e usare dagli assistenti AI, non solo posizionarsi su Google. Sul mio sito ho reso il testo leggibile senza JavaScript, deciso quali bot AI ammettere, aggiunto llms.txt, una versione Markdown di ogni pagina, azioni WebMCP e un server MCP di sola lettura. Nel test di agent readiness di Hostinger il sito è passato da 79 a 86 su 100.

## Cos'è la ricerca agentica e come cambia i siti web?

La ricerca agentica è quella in cui un agente AI non si limita a mostrare link, ma legge le pagine, le confronta e a volte agisce al posto tuo: apre siti, segue link, compila moduli. Per un sito cambia il pubblico: oltre alle persone deve servire una macchina che legge, interroga e usa.

La ricerca classica restituisce una lista di risultati e lascia il lavoro a chi cerca. Un assistente come ChatGPT o Perplexity riscrive la domanda, recupera dei passaggi, li legge e risponde citando le fonti. Un agente fa un passo in più e completa un compito. Ognuno di questi passaggi può fallire se il sito non è leggibile per una macchina.

Per capire a che punto ero ho usato lo scanner di agent readiness di Hostinger. Controlla 26 punti divisi in sette aree: permesso di crawling, trovabilità, leggibilità, dati strutturati, informazioni commerciali, contenuti per agenti e interazione con gli agenti.

## Che differenza c'è tra SEO, GEO e AEO?

La SEO lavora per posizionare una pagina nei risultati dei motori di ricerca. La GEO, generative engine optimization, lavora perché i tuoi contenuti vengano recuperati e citati nelle risposte generate dall'AI. L'AEO, answer engine optimization, è quasi un sinonimo: punta a dare la risposta diretta che un assistente riprende.

Nella pratica le tre cose si sommano, non si sostituiscono. Una pagina che Google non riesce a leggere difficilmente verrà citata da un assistente AI. Quello che la GEO aggiunge è l'attenzione a come i modelli recuperano il testo: a pezzi, domanda per domanda, preferendo risposte chiare e verificabili.

La ricerca agentica è il passo successivo: non basta essere letti e citati, bisogna anche poter essere usati.

## Perché il testo del sito deve essere leggibile senza JavaScript?

Perché molti crawler AI leggono l'HTML così come arriva dal server e non eseguono JavaScript. Se testi, servizi e contatti compaiono solo dopo che uno script li carica, per quei crawler la pagina è vuota. È il primo controllo da fare, prima di qualsiasi file per l'AI.

Il mio sito era costruito con un site builder AI. Comodo per partire, ma ogni modifica passava da lì. L'ho spostato su una copia statica in un repository GitHub: ogni pagina contiene già tutto il testo nell'HTML, e ogni push si pubblica da solo sull'hosting in pochi secondi.

Non partivo da zero. Il test di Hostinger dava già 79 su 100: robots.txt, sitemap, titoli, meta description, canonical, dati strutturati e llms.txt erano a posto. Il lavoro vero era sulle ultime tre aree.

## Devo bloccare GPTBot nel robots.txt?

Dipende da cosa vuoi permettere. GPTBot raccoglie dati per addestrare i modelli di OpenAI, mentre le risposte con ricerca di ChatGPT usano OAI-SearchBot e ChatGPT-User. Puoi quindi bloccare l'addestramento e restare citabile. Io ho fatto questa scelta, e l'ho dichiarata in modo esplicito.

Nel mio robots.txt i crawler che cercano e citano, come OAI-SearchBot, Claude-SearchBot e PerplexityBot, sono ammessi. Quelli che raccolgono dati per l'addestramento, come GPTBot, ClaudeBot e Google-Extended, sono bloccati. Google-Extended non decide la presenza nelle AI Overview, che dipendono dal normale Googlebot.

In più ogni gruppo di regole dichiara un Content-Signal: search=yes, ai-input=yes, ai-train=no. Cioè: puoi trovarmi e citarmi, non puoi usarmi per l'addestramento. La sitemap è dichiarata nello stesso file.

## Cos'è il file llms.txt e serve davvero?

È un file Markdown alla radice del sito che presenta il sito ai modelli linguistici: chi sei, cosa fai e quali pagine contano, con una riga di descrizione per ognuna. Serve, ma con aspettative giuste: i grandi motori non hanno confermato di usarlo, mentre diversi agenti e strumenti lo leggono già.

Per questo lo considero un costo basso con un possibile ritorno, non una garanzia. Il mio llms.txt presenta il profilo, elenca diario, guide e casi studio in italiano e in inglese, e ora rimanda anche alle versioni Markdown e al server MCP.

Accanto c'è llms-full.txt: tutte le 68 pagine del sito in un unico file, per un agente che vuole leggere tutto in una volta.

## Perché ogni pagina ha anche una versione Markdown?

Perché per un modello il Markdown costa molto meno dell'HTML e non contiene rumore. Una pagina web porta con sé menu, script, stili e pulsanti. La versione Markdown tiene solo titoli, paragrafi, liste e link, cioè quello che un agente deve leggere per rispondere.

Ogni pagina ha un gemello con estensione .md: aggiungi .md all'indirizzo e lo ottieni. Se un agente chiede una pagina con l'header Accept: text/markdown, il server gli risponde in Markdown allo stesso indirizzo, mentre le persone continuano a vedere la pagina normale. Ogni risposta porta anche un header Link che indica llms.txt e llms-full.txt.

Le versioni Markdown si rigenerano con uno script ogni volta che aggiorno il sito, quindi non restano indietro.

## I dati strutturati aiutano nella ricerca con l'AI?

Sì, perché tolgono ambiguità. I dati strutturati schema.org dicono in modo esplicito chi sei, cosa offri e quali domande trovano risposta nella pagina. Un modello non deve indovinarlo dal testo. Per la ricerca con l'AI contano soprattutto Person o Organization con i profili ufficiali, Article e FAQPage.

La mia home dichiara sei tipi: WebSite, Organization, ProfilePage, Person, FAQPage e ItemList, con i link a LinkedIn e GitHub. Gli articoli hanno Article, FAQPage e BreadcrumbList. Le FAQ visibili e quelle nei dati strutturati coincidono parola per parola.

## Cos'è WebMCP e il mio sito ne ha bisogno?

WebMCP è uno standard nuovo con cui una pagina dichiara azioni che un agente nel browser può chiamare direttamente, invece di cliccare. Un server MCP fa lo stesso a un indirizzo a cui si collegano assistenti come Claude o ChatGPT. Sono ancora in fase iniziale: utili da provare, non obbligatori.

Per un e-commerce le azioni sarebbero "cerca prodotto" o "aggiungi al carrello". Per un sito personale ho scelto tre azioni di sola lettura: cercare nel diario e nelle guide, leggere una pagina in Markdown e ottenere i contatti. Non scrivono e non inviano niente.

Il server MCP è un piccolo file PHP sul mio hosting, raggiungibile su veronicapasqualin.com/mcp, senza login, e una server card lo annuncia agli agenti. Ho pubblicato la card solo dopo che il server rispondeva davvero: annunciare un server che non esiste sarebbe una dichiarazione falsa.

## Come si misura se il lavoro ha funzionato?

Con uno scanner che controlla il sito dal vivo, prima e dopo ogni modifica. Il mio punteggio è passato da 79 a 82 con le versioni Markdown e l'header Link, poi a 86 su 100 con il server MCP. La differenza utile però non è il voto: è quello che un agente ora riesce a fare.

Un punto non è stato rilevato. Le azioni WebMCP si registrano correttamente in un browser che le supporta, ma lo scanner dichiara di non riuscire a eseguire la home. Lo dichiarava già prima di questo lavoro, quindi il limite sembra dello strumento.

Mancano ancora due cose, e una è una scelta. Le pagine separate per chi sono, contatti e privacy valgono quattro punti e arriveranno. Telefono e indirizzo nei dati strutturati valgono due punti, ma per una consulente che lavora da sola non ha senso pubblicarli.

## Come si fa SEO per l'intelligenza artificiale, da dove partire?

Dalle basi, in quest'ordine: testo leggibile senza JavaScript, robots.txt con le scelte giuste sui bot AI, sitemap, pagine scritte a domanda e risposta con dati strutturati. Poi llms.txt e versioni Markdown. WebMCP e MCP hanno senso solo quando il sito offre azioni vere da far fare a un agente.

L'ordine conta perché ogni livello dipende da quello sotto. Un server MCP non serve se gli agenti non possono leggere le pagine, e un llms.txt non serve se rimanda a pagine che un crawler non riesce a interpretare. Anche moduli e pulsanti contano: etichette chiare e niente pop-up che bloccano il contatto aiutano sia le persone sia gli agenti.

## Domande frequenti

Come faccio a far apparire il mio sito su ChatGPT?

Permetti a OAI-SearchBot e ChatGPT-User di leggere il sito nel robots.txt, rendi il testo leggibile senza JavaScript e scrivi pagine che rispondono a domande precise in modo diretto e verificabile. Essere già ben posizionati nei motori di ricerca aiuta, perché le risposte con ricerca partono da lì.

Cos'è l'AEO?

L'AEO, answer engine optimization, è l'ottimizzazione dei contenuti per i motori che danno una risposta invece di una lista di link, come ChatGPT, Perplexity o le AI Overview di Google. In pratica coincide in gran parte con la GEO.

Come si posiziona un sito nelle AI Overview e in AI Mode di Google?

Google indica che valgono le stesse buone pratiche della SEO: pagine indicizzabili, contenuti utili e originali, testo leggibile, dati strutturati coerenti con quello che si vede. Non esiste un file speciale per entrarci. Google-Extended non influisce sulla presenza nelle AI Overview.

Le versioni Markdown creano contenuti duplicati per Google?

No, se sono gestite bene. Le persone e i motori di ricerca ricevono sempre la pagina HTML con il suo canonical. Il Markdown arriva solo a chi lo chiede con l'estensione .md o con l'header Accept: text/markdown.

Serve un server MCP a un sito che non vende niente?

Non è indispensabile. Ha senso se il sito ha contenuti che un agente può cercare o azioni utili da fare. Per un portfolio bastano uno strumento di ricerca e uno di lettura. Se non c'è un server vero, non va pubblicata la server card.

Condividi

## Parliamone

Hai un’idea, una domanda o un’esperienza diversa? Mi farebbe piacere sentirla. Scrivimi o lascia un commento su LinkedIn.

[Parliamone su LinkedIn →](https://www.linkedin.com/in/veronica-pasqualin/)

[← Torna al diario](https://veronicapasqualin.com/diario)
