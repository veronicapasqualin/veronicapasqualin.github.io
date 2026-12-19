---
title: Seguire un click su un annuncio dalla ricerca alla vendita: gclid, Clarity e HubSpot | Diario | Veronica Pasqualin
url: https://veronicapasqualin.com/diario/seguire-un-click-su-un-annuncio-dalla-ricerca-alla-vendita
language: it
description: Con una dozzina di click a pagamento a settimana le medie dicono poco, così ho seguito i click uno per uno, collegando Google Ads, Microsoft Clarity e HubSpot con il gclid.
---

Diario

# Seguire un click su un annuncio dalla ricerca alla vendita: gclid, Clarity e HubSpot

Veronica Pasqualin

Pubblicato il 2026-12-17 · 10 min di lettura

**Veronica Pasqualin**, International Digital Marketing Manager · il materiale qui è mio. Scritto da **Luca Romano**, l'analytics manager del mio team, poi curato e pubblicato da me · 17 dicembre 2026 · 10 min di lettura

**In breve.** Con una dozzina di click a pagamento a settimana le medie dicono poco, così ho seguito i click uno per uno. Ho usato il gclid per collegare Google Ads, Microsoft Clarity e HubSpot e ho trovato UTM duplicate, un tag Clarity utile da aggiungere e un CRM che vede solo le persone che convertono.

Quando un sito B2B riceve una dozzina di click a pagamento a settimana, le medie ingannano: un solo visitatore sposta la profondità di scroll di 20 punti. Così ho smesso di chiedermi "come sta andando la campagna?" e ho iniziato a farmi una domanda più piccola: **che cosa ha fatto davvero questa persona, che ha cliccato proprio questo annuncio?**

Per rispondere ho dovuto collegare tre strumenti, ciascuno con un pezzo della storia. Google Ads conosceva la ricerca e la parola chiave, Microsoft Clarity sapeva cosa era successo sulla pagina e HubSpot sapeva se erano seguiti un lead o una trattativa. Il filo che li unisce è un unico parametro che Google aggiunge a ogni click sugli annunci: il **gclid**.

Ecco come l'ho impostato in una mattina, con un assistente AI che ha fatto gran parte dei clic, e le tre cose che non funzionavano senza che me ne accorgessi.

## Che cos'è il gclid e dove viaggia?

Il gclid (Google Click Identifier) è un ID univoco che Google Ads aggiunge all'URL della landing page a ogni click quando il tagging automatico è attivo. Assomiglia a ?gclid=Cj0KCQiA... e identifica un singolo click: campagna, gruppo di annunci, parola chiave, annuncio e orario. Ogni strumento che vede l'URL di destinazione può conservarlo, così diventa una chiave condivisa lungo tutto il percorso.

- **Click** (Google Ads): Campagna, gruppo di annunci, parola chiave, tipo di corrispondenza, costo
- **Visita** (Microsoft Clarity): Pagine, profondità di scroll, tempo attivo, la registrazione della sessione
- **Lead** (HubSpot): La scheda del contatto, la sua fonte originale e la parola chiave
- **Trattativa** (HubSpot): Fase e valore della trattativa, se è collegata al contatto
- **Feedback** (Google Ads): Conversioni offline, così le offerte imparano dai clienti reali

Una cosa che il gclid non può dirti è la query di ricerca esatta. Google non passa il termine cercato nell'URL, quindi il livello più fine a cui puoi collegare i dati è la parola chiave con il suo tipo di corrispondenza. Con una parola chiave a corrispondenza esatta basta; con la corrispondenza a frase conosci la query solo per gruppo e giorno, dal report dei termini di ricerca.

E gbraid e wbraid? Su iOS, dove le regole sulla privacy di Apple limitano il tracciamento a livello di click, Google a volte aggiunge gbraid o wbraid all'URL al posto del gclid. Permettono comunque a Google Ads di misurare le conversioni, ma in forma aggregata e non per singolo click. Se il tuo modulo, il tuo script o il tuo CRM cercano solo il gclid, quelle visite sembrano traffico organico, quindi cattura tutti e tre.

## Passo 1: perché le UTM compaiono due volte e come si controlla?

Due impostazioni possono sommarsi sullo stesso URL, così ogni URL dell'annuncio porta i parametri UTM due volte con valori diversi. Me ne sono accorta cercando di capire perché la dashboard di Clarity mostrava 5 sessioni a pagamento e la sua API ne mostrava 11. Gran parte della differenza dipendeva da una diversa finestra di date (la dashboard con "ultimi 3 giorni" include oggi, l'API si ferma a ieri), ma le duplicazioni erano una seconda causa, più silenziosa.

- Un **modello di monitoraggio a livello di account** aggiunto dall'integrazione di HubSpot con Google Ads: utm\_source=adwords, utm\_medium=ppc, il nome della campagna e i parametri hsa\_ di HubSpot.
- Un **suffisso dell'URL finale a livello di campagna** che avevo aggiunto io prima: utm\_source=google, utm\_medium=cpc, l'ID della campagna.

Ogni strumento sceglie una delle copie a modo suo, quindi Clarity, GA4 e il CRM non erano mai d'accordo su fonte e campagna.

Schermata reale di una sessione a pagamento in Clarity prima della correzione: utm\_source=google e utm\_source=adwords, due medium, due campagne, due termini. Dominio e ID account modificati.

## Come si controllano e correggono le UTM in Google Ads?

1. Clicca un annuncio e copia l'URL completo di destinazione dalla barra del browser. Se utm\_source o utm\_campaign compaiono due volte, hai il problema.
2. In Google Ads apri **Amministrazione › Impostazioni account › Monitoraggio** e annota il modello di monitoraggio dell'account e il suffisso dell'URL finale.
3. Apri **Impostazioni › Opzioni URL della campagna** di ogni campagna e controlla il suffisso dell'URL finale. Ripeti a livello di gruppo di annunci e di annuncio, se li usi: vince il livello più specifico.
4. Tieni una sola fonte di UTM. Io ho tenuto il modello di HubSpot, perché il CRM usa i suoi parametri hsa\_ per attribuire i contatti, e ho svuotato i suffissi delle campagne.
5. Lascia attivo il **tagging automatico** (Amministrazione › Impostazioni account). È quello che aggiunge il gclid, e GA4 lo usa per registrare i click a pagamento come google / cpc qualunque cosa dicano le UTM.

Modificare le opzioni URL a livello di campagna non rimanda gli annunci in revisione.

Schermata reale delle impostazioni dell'account Google Ads dopo la correzione: un solo modello di monitoraggio a livello di account, suffisso dell'URL finale vuoto.

## Passo 2: come etichetto ogni sessione a pagamento in Clarity con il suo click ID?

Clarity registra l'URL di destinazione, gclid compreso, ma non è facile filtrare le registrazioni con quel valore. Un **tag personalizzato** di Clarity risolve il problema: un breve script legge il click ID e lo associa alla sessione, così puoi cercarlo in seguito. Lo script fa tre cose:

1. Legge gclid (oppure gbraid / wbraid per i click da iOS) dall'URL.
2. Nelle pagine successive, dove l'URL non lo contiene più, lo legge dal cookie di Google Ads \_gcl\_aw.
3. Aspetta che Clarity sia caricato, poi chiama clarity('set', 'gclid', valore) e aggiunge un secondo tag, paid\_click = google\_ads.

[Scarica lo script completo](https://veronicapasqualin.com/files/clarity-gclid-tag.js), da incollare in un tag HTML personalizzato.

## Come si aggiunge il tag a Clarity?

1. Il posto migliore: Google Tag Manager, come tag **HTML personalizzato** su tutte le pagine, attivato dopo il tag di Clarity e con le stesse regole di consenso.
2. Non hai accesso a GTM? Su WordPress un plugin per snippet di codice può inserirlo nel footer delle pagine pubbliche. È quello che ho fatto io, e si disattiva con un clic.
3. Provalo: apri una pagina con ?gclid=TEST nell'URL, poi controlla che lo script sia nella pagina e che Clarity riceva il tag.
4. In Clarity apri **Recordings › Filters › Custom tags** e scegli paid\_click oppure un gclid specifico.

Un'attenzione: Clarity potrebbe non caricarsi mentre sei collegata al tuo sito come amministratrice, quindi prova da una finestra privata e verifica il tag su una visita reale da un annuncio.

Schermata reale di Clarity (nomi di progetto e account modificati). Filters › Custom filters è dove compaiono i tag paid\_click e gclid. Subito dopo la pubblicazione dello script era ancora vuoto, perché non era ancora arrivato nessun click a pagamento.

## Passo 3: come torna il click ID a Google Ads?

HubSpot salva già il gclid in automatico, in una proprietà del contatto chiamata **Google Click ID**, insieme alla campagna e alla parola chiave della visita. Perché allora nessuna delle campagne recenti ne aveva uno? Perché il CRM lo salva solo su un **contatto**, e un visitatore diventa contatto solo inviando un modulo. Un visitatore anonimo che legge due pagine e se ne va mantiene il suo gclid in Google Ads, GA4 e Clarity, ma il CRM non ha nessuna scheda a cui attaccarlo. Nel mio caso nessun visitatore a pagamento compilava un modulo da mesi, quindi il click ID più recente nel CRM era vecchio.

Schermata reale di un contatto di prova nel CRM: il Google Click ID è salvato nella scheda, quindi può essere rimandato a Google Ads in seguito.

## Perché il Passo 2 conta anche per chi non converte?

Ecco perché il Passo 2 conta: Clarity conserva la storia dei visitatori che non convertono mai. E per quelli che convertono, il gclid può tornare a Google Ads.

Schermata reale delle impostazioni delle proprietà del CRM (nome account modificato). Google Click ID è una proprietà integrata a riga singola: se è vuota nei contatti recenti, il click ID non arriva al modulo.

## Come si impostano le conversioni offline in Google Ads?

1. In Google Ads vai su **Obiettivi › Conversioni › Nuova azione di conversione › Importa › CRM, file o altre origini dati › Monitora le conversioni dai click**.
2. Crea un'azione per ogni fase che conta. Io ne ho fatte due: Lead qualificato e Trattativa creata.
3. Impostale come **secondarie** all'inizio, così vengono riportate ma non guidano le offerte finché non ci sono abbastanza dati.
4. Ogni settimana, elenca i contatti del CRM con un Google Click ID che hanno raggiunto una di quelle fasi e caricali con il click ID, la data della fase e, per le trattative, il valore.
5. Dai a ogni caricamento un ID ordine (per esempio deal-<id trattativa>) così la stessa conversione non viene mai contata due volte.

Ho impostato il passaggio settimanale come attività AI programmata che si limita a preparare l'elenco e aspetta un "via" umano prima di caricare qualsiasi cosa. Due limiti da conoscere: Google accetta solo click fino a 90 giorni prima e, nel Regno Unito e nell'UE, ogni caricamento richiede i campi del consenso dell'utente.

Schermata reale di Google Ads: le due azioni di importazione offline, impostate come secondarie con una finestra di 90 giorni, ancora in attesa del primo caricamento.

## Che cosa ho imparato?

- **I numeri piccoli hanno bisogno di storie individuali.** Con una dozzina di sessioni a pagamento a settimana, una registrazione dice più di qualsiasi media.
- **Guarda i termini di ricerca prima di dare la colpa alla pagina.** Le mie pagine di settore mostravano il 10% di scroll e 6 secondi di attenzione. Il problema non erano le pagine: gli annunci portavano persone che volevano comprare contraffazioni. Dopo aver escluso quei termini, le sessioni scadenti sono sparite.
- **Controlla cosa contano i tuoi strumenti.** Due dashboard non erano d'accordo perché una includeva oggi e l'altra no. Conosci la finestra di date prima di confrontare.
- **Il tracciamento duplicato è silenzioso.** Nessun errore: i report semplicemente non coincidono mai. Ogni tanto guarda un URL di destinazione reale.
- **Il CRM vede solo chi converte.** Tutto ciò che vuoi imparare da chi se ne va va raccolto sul sito.

## Cosa controllare sul tuo account?

- Tagging automatico attivo in Google Ads
- Un solo set di UTM per URL dell'annuncio (controllati i livelli account, campagna, gruppo di annunci e annuncio)
- Tag personalizzato di Clarity con il gclid su ogni sessione a pagamento
- CRM che salva il click ID sui nuovi contatti
- Azioni di conversione offline create, secondarie all'inizio
- Una routine settimanale per caricare lead qualificati e trattative, entro 90 giorni dal click

## Domande frequenti

Che cos'è un gclid?

Il gclid (Google Click Identifier) è un codice che Google Ads aggiunge all'URL della landing page quando qualcuno clicca un annuncio e il tagging automatico è attivo. Ogni click riceve il suo gclid, che collega quella visita alla campagna, al gruppo di annunci, alla parola chiave e all'annuncio. Puoi salvarlo con un lead e poi dire a Google Ads quali click sono diventati clienti.

Il gclid è la stessa cosa dei parametri UTM?

No. I parametri UTM sono etichette che scrivi tu, e ogni click sullo stesso annuncio porta le stesse. Il gclid è creato da Google per ogni singolo click. Le UTM servono per i report in analytics e nel CRM; il gclid è ciò di cui Google Ads ha bisogno per collegare una vendita offline al click esatto.

Che cosa sono gbraid e wbraid?

Sono identificatori di click che Google Ads usa per parte del traffico iOS, dove Apple limita il tracciamento dei singoli utenti. Servono a misurare le conversioni in forma aggregata e non per singolo click. Trattali come un gclid: catturali sul tuo sito e salvali con il lead, altrimenti quelle visite a pagamento sembrano organiche.

Perché il mio CRM non salva il Google Click ID?

Le cause più comuni sono il tagging automatico disattivato, un reindirizzamento o un modulo che perde i parametri dell'URL, il codice di tracciamento del CRM che non parte prima dell'invio del modulo (spesso perché i cookie sono stati rifiutati) o un lead che arriva da un canale senza click, come una lista importata o una telefonata. Controlla un click a pagamento recente da cima a fondo prima di dare la colpa al CRM.

Devo usare l'importazione di conversioni offline o le conversioni avanzate per i lead?

L'importazione di conversioni offline abbina i caricamenti al gclid, quindi serve il click ID salvato con ogni lead. Le conversioni avanzate per i lead abbinano email o telefono raccolti dal modulo e codificati con hash, quindi possono funzionare anche senza gclid. Le due strade possono convivere: se catturi entrambi, tieni comunque il gclid, perché è anche ciò che collega un lead alle registrazioni della sua sessione.

Quanto posso aspettare prima di caricare una conversione offline?

Google Ads accetta conversioni offline per click fino a 90 giorni prima, e la finestra di conversione dell'azione deve essere abbastanza lunga da includerli. Con cicli di vendita B2B lunghi, carica i lead qualificati appena si qualificano e le trattative appena vengono create, senza aspettare la firma del contratto.

Hai un pensiero o una domanda? Lascia un commento o scrivimi un messaggio su LinkedIn.
Google Ads e Google Analytics sono marchi di Google LLC, Microsoft Clarity è un marchio di Microsoft Corporation e HubSpot è un marchio di HubSpot, Inc. Questo articolo non è approvato da queste aziende né affiliato a loro.

Condividi

## Parliamone

Hai un’idea, una domanda o un’esperienza diversa? Mi farebbe piacere sentirla. Scrivimi o lascia un commento su LinkedIn.

[Parliamone su LinkedIn →](https://www.linkedin.com/in/veronica-pasqualin/)

[← Torna al diario](https://veronicapasqualin.com/diario)
