# Orario Marconi – Corso serale

Sito web multipagina e PWA per consultare l'orario del corso serale.

## Pagine HTML
- `index.html`: home e accesso rapido alla propria classe.
- `orari.html`: orario per classe e giorno, condivisione del collegamento e stampa/PDF.
- `docenti.html`: tabella dei docenti e delle lezioni ricavata dai dati disponibili.
- `informazioni.html`: presentazione, istruzioni ed elenchi informativi.

## File principali
- `style.css`: grafica responsive, menu e stampa.
- `site.js`: menu mobile, data nel footer e scelta classe dalla home.
- `app.js`: gestione interattiva dell'orario, condivisione, installazione PWA.
- `docenti.js`: generazione della tabella docenti.
- `orari/2026-2027.js`: dati delle lezioni.
- `manifest.json`, `sw.js`: installazione e cache offline.
- `icons/`: logo e icone delle materie.

## Requisiti della consegna scolastica
Il progetto include paragrafi, immagini, collegamenti, tabelle, elenchi puntati e numerati, menu dinamico, quattro pagine HTML, logo, footer con data e copyright, CSS e JavaScript.

## Pubblicazione su GitHub / Netlify
Caricare il contenuto di questa cartella nel repository. Per GitHub Pages selezionare il branch e la cartella principale (root) nelle impostazioni Pages. In Netlify impostare la cartella principale come Publish directory; non è necessario un comando di build. La condivisione dei link è attiva dopo la pubblicazione su HTTPS; in locale viene mostrato un avviso perché il collegamento locale non è raggiungibile dagli altri.

## Aggiornare gli orari
I dati sono separati in `orari/2026-2027.js`. Per aggiornare l'orario, mantenere la stessa struttura dati, aggiornare il riferimento allo script in `orari.html` e incrementare il nome cache in `sw.js`. La 5SI è predisposta ma non contiene lezioni: non inserire dati non verificati.

## Nota
Questo è un progetto web didattico e informativo, non un canale ufficiale dell'istituto. Verificare sempre gli orari con le comunicazioni ufficiali della scuola.
