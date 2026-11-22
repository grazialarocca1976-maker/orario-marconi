# Orario Marconi - prima versione

## Cosa contiene
- Orario 3SI e 4SI trascritto dal PDF fornito (pagina 1).
- Nomi docenti/ITP ricavati dalle pagine 1-5.
- Orologio e individuazione automatica della lezione in corso.
- Selettore classe e giorno.
- Consultazione lezioni per docente.
- Inserimento locale di variazioni/sostituzioni (modalità demo).
- Layout adattivo e predisposizione PWA.

## Avvertenza importante
Questa è una prima versione dimostrativa. Le variazioni si salvano nel browser/dispositivo che le inserisce, non sono ancora condivise online. Per rendere le modifiche visibili a tutti bisogna collegare Supabase e configurare autenticazione e permessi amministratore. Il file `supabase_schema.sql` contiene lo schema iniziale, ma non è ancora collegato all'interfaccia.

## Prova sul PC
Apri un terminale nella cartella ed esegui:
`python -m http.server 8000`
Poi apri `http://localhost:8000`.

## Pubblicazione online
Puoi pubblicare i file statici su GitHub Pages, Netlify o Cloudflare Pages. Per la gestione condivisa delle variazioni serve completare l'integrazione Supabase prima di usare il sito in produzione.

## Orari
Fasce orarie riportate nel PDF:
0ª 17:30-18:30; 1ª 18:30-19:20; 2ª 19:20-20:10;
3ª 20:10-21:00; 4ª 21:00-21:50; 5ª 21:50-22:40.
Controllare il PDF originale per confermare ogni voce e gli eventuali aggiornamenti scolastici.
