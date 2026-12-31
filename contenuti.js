/* CONTENUTI DEL GIOCO: per aggiornarlo basta questo file.
   Ogni testo è una coppia [italiano, inglese].

   Per aggiungere un progetto, copia un blocco e cambia i valori:
     id        nome breve, unico, senza spazi
     nome      titolo del progetto
     breve     una riga, senza punto finale (compare quando si trova la reliquia)
     testo     descrizione per l'elenco dei progetti
     link      uno o più: [[testo italiano, testo inglese], indirizzo]
     per       a chi interessa: dirigente, sviluppatore, contributore, giocatore
     risposta  facoltativa: la risposta alla quarta domanda che porta a questo progetto
               (al massimo quattro per classe)
     invito    facoltativo: il pulsante per lasciare un messaggio [testi, repository, titolo della issue]
   Senza un disegno dedicato, la reliquia usa un cristallo. */
const GH = 'https://github.com/giovannidad/';
const CONTENUTI = {
  presentazione: [
    "Giovanni D'Addabbo si occupa di sistemi informativi e protezione dei dati nella pubblica amministrazione. Nel tempo libero scrive app Android e strumenti per giochi di ruolo.",
    "Giovanni D'Addabbo works on IT systems and data protection in the Italian public sector. In his spare time he builds Android apps and tools for role-playing games."
  ],

  /* Feste: in questi giorni l'eroe cambia vestito. Costumi disponibili: natale, jolly, befana, mare.
     Per provarne uno in qualsiasi giorno: aggiungi ?festa=natale all'indirizzo. */
  feste: [
    { giorno: 25, mese: 12, costume: 'natale', neve: true, augurio: ['Buon Natale!', 'Merry Christmas!'] },
    { giorno: 31, mese: 12, costume: 'jolly', augurio: ['Buona fine e buon principio!', 'Happy New Year!'] },
    { giorno: 6, mese: 1, costume: 'befana', augurio: ['Buona Epifania!', 'Happy Epiphany!'] },
    { giorno: 15, mese: 8, costume: 'mare', augurio: ['Buon Ferragosto!', 'Happy Ferragosto!'] }
  ],

  /* Curriculum: finché l'elenco è vuoto, la sezione non compare. Esempio di voce:
     { periodo: '2020 - oggi', titolo: ['Ruolo', 'Role'], dove: ['Ente', 'Organisation'], testo: ['Che cosa hai fatto.', 'What you did.'] } */
  cv: [],

  progetti: [
    { id: 'dash', nome: ['Dash4Muni', 'Dash4Muni'],
      breve: ['Tutti i servizi di un Comune in una pagina', "A town council's services on one page"],
      testo: ['Una pagina sola per i sistemi informativi di un Comune: stato dei servizi, notizie, avvisi via email quando qualcosa smette di rispondere.',
        "One page for a town council's IT systems: service status, news, and email alerts when something stops responding."],
      link: [[['Prova la demo', 'Try the demo'], 'https://giovannidad.github.io/Dash4Muni/'], [['Codice', 'Code'], GH + 'Dash4Muni']],
      per: ['dirigente', 'contributore'],
      risposta: { dirigente: ['Servizi che si fermano senza avvisare', 'Services that fail without warning'], contributore: ['Il racconto di come lavora il mio ente', 'The story of how my organisation works'] },
      invito: [['Racconta come il tuo ente controlla i servizi', 'Tell me how your organisation monitors its services'], 'Dash4Muni', ['Come controlliamo i servizi nel nostro ente', 'How we monitor our services']] },
    { id: '4ad', nome: ['4AD Solo Companion', '4AD Solo Companion'],
      breve: ['Four Against Darkness in solitario', 'Four Against Darkness, played solo'],
      testo: ['Tavolo da gioco per Four Against Darkness in solitario, con mappa a matita e dadi 3D. Accetta avventure scritte da altri.',
        'A solo play table for Four Against Darkness, with a pencil-style map and 3D dice. It loads adventures written by others.'],
      link: [[['Gioca nel browser', 'Play in the browser'], 'https://giovannidad.github.io/4AD-Solo-Companion/'], [['Codice', 'Code'], GH + '4AD-Solo-Companion']],
      per: ['giocatore', 'contributore'],
      risposta: { giocatore: ['I compagni', 'Companions'], contributore: ["Un'avventura o una mappa", 'An adventure or a map'] },
      invito: [["Proponi un'avventura per 4AD", 'Suggest an adventure for 4AD'], '4AD-Solo-Companion', ['Proposta di avventura: ', 'Adventure proposal: ']] },
    { id: 'nonna', nome: ['GrandmaLauncher', 'GrandmaLauncher'],
      breve: ['Android a pulsanti grandi', 'Android with big buttons'],
      testo: ['Schermata iniziale Android con pulsanti grandi e temi ad alto contrasto, per persone anziane e per chi vuole un telefono semplice.',
        'An Android home screen with big buttons and high-contrast themes, for older people and anyone who wants a simple phone.'],
      link: [[['Codice e download', 'Code and download'], GH + 'GrandmaLauncher']],
      per: ['sviluppatore', 'contributore'],
      risposta: { sviluppatore: ["Un'interfaccia che chiunque possa leggere", 'An interface anyone can read'], contributore: ["Idee o codice per un'app", 'Ideas or code for an app'] },
      invito: [["Suggerisci un'idea per un'app Android", 'Suggest an idea for an Android app'], 'GrandmaLauncher', ['Idea: ', 'Idea: ']] },
    { id: 'corsi', nome: ['Corsi', 'Courses'],
      breve: ['AI Act, GDPR e protocollo per chi lavora in Comune', 'AI Act, GDPR and records management, in Italian'],
      testo: ['Libri, slide e test su AI Act, GDPR e protocollo informatico, pensati per chi lavora in un Comune. Tre livelli per ogni corso.',
        'Books, slides and tests on the AI Act, GDPR and digital records management, written for town council staff. Three levels per course, in Italian.'],
      link: [[['Apri i corsi', 'Open the courses'], GH + 'Corsi']],
      per: ['dirigente', 'contributore'],
      risposta: { dirigente: ['Colleghi da formare su AI, GDPR e protocollo', 'Colleagues to train on AI and GDPR'], contributore: ['Correzioni a un corso', 'Corrections to a course'] },
      invito: [['Segnala un errore in un corso', 'Report a mistake in a course'], 'Corsi', ['Correzione al corso: ', 'Course correction: ']] },
    { id: 'note', nome: ["Dadd's Notes", "Dadd's Notes"],
      breve: ['Startup, ricerca e costi del software', 'Startups, research and the cost of software'],
      testo: ['Su Substack: storie di startup, paper di informatica spiegati e costi reali del software.',
        'On Substack: startup stories, computer science papers explained, and what software really costs. In Italian.'],
      link: [[['Leggi su Substack', 'Read on Substack'], 'https://giovannidad.substack.com/']],
      per: ['dirigente'],
      risposta: { dirigente: ['Capire quanto costa davvero il software', 'Knowing what software really costs'] } },
    { id: 'spam', nome: ['SpamCallBlocker', 'SpamCallBlocker'],
      breve: ['Ferma le chiamate moleste, senza Internet', 'Stops nuisance calls, no Internet needed'],
      testo: ["App Android che rifiuta le chiamate dall'estero e dai numeri che scegli tu. Non accede a Internet: i dati restano sul telefono.",
        'An Android app that rejects calls from abroad and from numbers you choose. It never goes online: your data stays on the phone.'],
      link: [[['Codice e download', 'Code and download'], GH + 'SpamCallBlocker']],
      per: ['sviluppatore'],
      risposta: { sviluppatore: ['Un guardiano che lavora senza Internet', 'A guardian that works offline'] } },
    { id: 'bey', nome: ['BeyVideoAssist', 'BeyVideoAssist'],
      breve: ['La sfida rivista al rallentatore', 'The match, replayed in slow motion'],
      testo: ['App Android che registra una sfida di Beyblade e la rivede al rallentatore, fotogramma per fotogramma.',
        'An Android app that records a Beyblade match and replays it in slow motion, frame by frame.'],
      link: [[['Codice e download', 'Code and download'], GH + 'BeyVideoAssist']],
      per: ['sviluppatore'],
      risposta: { sviluppatore: ['Un occhio che ferma il tempo', 'An eye that stops time'] } },
    { id: 'pet', nome: ['TamagochiBar', 'TamagochiBar'],
      breve: ['Una creatura nella Touch Bar', 'A creature in the Touch Bar'],
      testo: ['Una piccola creatura in pixel art che vive nella Touch Bar del MacBook Pro.', 'A small pixel art creature that lives in the MacBook Pro Touch Bar.'],
      link: [[['Guardala al lavoro', 'See it at work'], GH + 'TamagochiBar']],
      per: ['sviluppatore'],
      risposta: { sviluppatore: ['Una creatura inutile e ben fatta', 'A useless, well-made creature'] } },
    { id: 'mappe', nome: ['DungeonAutoMaps', 'DungeonAutoMaps'],
      breve: ['Dungeon a mano o generati', 'Dungeons, hand-drawn or generated'],
      testo: ['Editor di dungeon: disegni la mappa a mano o la generi in automatico, la guardi in 2D o in 3D isometrico e la esporti in PNG.',
        'A dungeon editor: draw the map by hand or generate it, view it in 2D or isometric 3D, and export it as PNG.'],
      link: [[['Codice e prova online', 'Code and online version'], GH + 'DungeonAutoMaps']],
      per: ['giocatore'],
      risposta: { giocatore: ['La mappa', 'The map'] } },
    { id: 'pg', nome: ['Generatori di personaggi', 'Character generators'],
      breve: ['Eroi pronti per tre giochi', 'Heroes ready for three games'],
      testo: ['App web per creare personaggi di La Leggenda dei Cinque Anelli, Cosmere e The Strange, a mano o con il caso.',
        'Web apps to create characters for Legend of the Five Rings, Cosmere and The Strange, by hand or at random.'],
      link: [[['Cinque Anelli', 'Five Rings'], 'https://giovannidad.github.io/L5r-character-manager/'], [['Cosmere', 'Cosmere'], 'https://giovannidad.github.io/cosmere-pg-generator/'], [['The Strange', 'The Strange'], 'https://giovannidad.github.io/TheStrange-Character-Creator/']],
      per: ['giocatore'],
      risposta: { giocatore: ["L'eroe", 'The hero'] } },
    { id: 'scacchi', nome: ['Corso di scacchi', 'Chess course'],
      breve: ['Da Elo 700 a 1500', 'From Elo 700 to 1500, in Italian'],
      testo: ['Da Elo 700 a 1500: libro, slide e test, dalle basi al gioco con un piano.', 'From Elo 700 to 1500: book, slides and tests, from the basics to playing with a plan. In Italian.'],
      link: [[['Apri il corso', 'Open the course'], GH + 'Corsi/tree/main/Scacchi%20-%20da%20Elo%20700%20a%201500']],
      per: ['giocatore'] }
  ]
};
