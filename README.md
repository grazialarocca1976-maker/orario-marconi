# Orario Marconi – Corso serale

Applicazione web installabile (PWA) per consultare l'orario delle classi serali 3SI, 4SI e 5SI.

## Contenuto
- `index.html`: pagina principale
- `style.css`: grafica responsive
- `app.js`: comportamento dell'applicazione
- `orari/2026-2027.js`: dati dell'orario scolastico
- `manifest.json` e `sw.js`: installazione e uso offline di base
- `icons/icon.svg`: icona generale dell'app
- `icons/materie/`: icone SVG dedicate alle materie

## Pubblicazione su Netlify
1. Caricare il contenuto di questa cartella nel repository GitHub privato.
2. In Netlify scegliere Add new project / Import an existing project.
3. Collegare GitHub e selezionare il repository `orario-marconi`.
4. Per questo progetto statico lasciare vuoti Build command e Publish directory impostata alla cartella principale (`.` o root, secondo l'interfaccia).
5. Avviare il deploy.

## Aggiornare l'orario
I dati sono separati dal codice in `orari/2026-2027.js`.
Per un nuovo anno:
1. creare un nuovo file, ad esempio `orari/2027-2028.js`, con la stessa struttura dati;
2. aggiornare in `index.html` il riferimento allo script dell'anno attivo;
3. aggiornare il nome della cache in `sw.js` (es. `orario-marconi-v2`) per evitare che dispositivi conservino file vecchi;
4. caricare le modifiche su GitHub: Netlify pubblicherà la nuova versione.

Quando avrai il nuovo PDF, puoi caricarlo qui in ChatGPT: estrarrò i dati, controllerò le classi e preparerò il nuovo file dati. Non serve che tu inserisca manualmente le lezioni.

## Nota sui dati
La versione iniziale contiene 3SI e 4SI trascritti dal PDF `orario_serale_versione_7.pdf`, in vigore dal 9/11. La 5SI è predisposta ma senza lezioni perché non compare nel PDF fornito.
Controllare sempre l'orario con il documento ufficiale della scuola prima di distribuirlo agli studenti.

## Limiti della versione iniziale
- Non gestisce sostituzioni (scelta intenzionale).
- La ricerca docente mostra le presenze ricavate dall'orario della classe selezionata.
- Non include un sistema di modifica online: per aggiornare i dati si modifica il file JS e si pubblica una nuova versione.
- L'orario offline dipende dalla cache del browser e potrebbe richiedere una prima visita online.
