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

  /* Curriculum: compare sotto i progetti. "periodo" è un testo, oppure una coppia [italiano, inglese]. */
  cv: [
    { periodo: ['dal 2025', 'since 2025'], titolo: ['Funzionario responsabile dei sistemi informativi', 'IT Systems Manager'], dove: ['Comune di Terlizzi (BA)', 'Municipality of Terlizzi, Italy'],
      testo: ["Gestione e sviluppo dell'infrastruttura digitale del Comune, sicurezza dei sistemi, progetti di transizione digitale finanziati dal PNRR.", "Running and developing the town's digital infrastructure, systems security, and digital transition projects funded by Italy's recovery plan (PNRR)."] },
    { periodo: '2025', titolo: ['Project manager tecnico', 'Technical Project Manager'], dove: ['Dyrecta Lab, Conversano', 'Dyrecta Lab, Conversano'],
      testo: ['Coordinamento di progetti che integrano hardware e software, in telemedicina, IoT e cybersecurity.', 'Coordinating projects that combine hardware and software, in telemedicine, IoT and cybersecurity.'] },
    { periodo: '2010 - 2024', titolo: ['Da sviluppatore full stack a project manager', 'From full-stack developer to project manager'], dove: ['Rhubbit, Bari', 'Rhubbit, Bari'],
      testo: ["Siti e plugin WordPress, backend PHP e frontend React per clienti in Italia e nel Regno Unito. Poi analisi, business case e gestione di progetti con SCRUM. Tra questi, il passaggio al cloud di Omeco e due app per l'arte a Londra, con beacon e realtà aumentata.",
        'WordPress sites and plugins, PHP back ends and React front ends for clients in Italy and the UK. Later, analysis, business cases and SCRUM project management, including the move to the cloud at Omeco and two art apps in London using beacons and augmented reality.'] },
    { periodo: '2023 - 2024', titolo: ["Manager dell'innovazione", 'Innovation Manager'], dove: ['elenco Unioncamere', 'Unioncamere register, Italy'],
      testo: ["Iscritto all'elenco nazionale dei manager dell'innovazione.", 'Listed in the national register of innovation managers.'] },
    { periodo: '2011 - 2014', titolo: ['Sviluppatore VB.NET e Visual C++', 'VB.NET and Visual C++ Developer'], dove: ['Auriga, Bari', 'Auriga, Bari'],
      testo: ["Componenti per la sicurezza del software bancario: strumenti per installare e inizializzare hardware con crittografia RSA.", 'Security components for banking software: tools to install and initialise hardware using RSA encryption.'] },
    { periodo: '2009 - 2011', titolo: ['Sviluppatore Java e C#', 'Java and C# Developer'], dove: ['Bee Team per Praxis Calcolo, Roma', 'Bee Team for Praxis Calcolo, Rome'],
      testo: ['Sistemi transazionali per Poste Italiane, Telecom Italia e Terna.', 'Transactional systems for Poste Italiane, Telecom Italia and Terna.'] },
    { periodo: '2007 - 2009', titolo: ['Analista e sviluppatore C#', 'Analyst and C# Developer'], dove: ['SER & Practices (Università di Bari), poi Dataservice', 'SER & Practices (University of Bari), then Dataservice'],
      testo: ["Ottimizzazione dei processi aziendali, piattaforme per domande di contributo, progetti di intelligenza artificiale per la produzione.", 'Business process optimisation, platforms for grant applications, and artificial intelligence projects for production.'] },
    { periodo: '1999 - 2008', titolo: ['Laurea specialistica in Informatica, 110/110', "Master's degree in Computer Science, 110/110"], dove: ['Università degli Studi di Bari', 'University of Bari'],
      testo: ['Preceduta dalla laurea di primo livello nello stesso ateneo (2005).', "After a bachelor's degree at the same university (2005)."] },
    { periodo: '', titolo: ['Fuori dal lavoro', 'Outside work'], dove: ['montagna, fotografia, CrossFit', 'mountains, photography, CrossFit'],
      testo: ["Socio del CAI e della FIAF. Ogni anno organizza una mostra con i circoli fotografici della provincia. Inglese: B2 in lettura e scrittura, B1 nel parlato.", 'Member of the Italian Alpine Club (CAI) and of the Italian federation of photography clubs (FIAF). He organises a yearly exhibition with the local clubs. English: B2 reading and writing, B1 speaking.'] }
  ],

  /* "Lo sapevi che...": una frase a caso dopo ogni livello superato, senza ripetizioni finché non sono uscite tutte.
     Ogni frase continua le parole "Lo sapevi che" / "Did you know that". */
  curiosita: [
    ['nel 1999 Giovanni è arrivato terzo alle Olimpiadi di informatica di Melfi? Era l\'unico iscritto del suo liceo.', 'in 1999 Giovanni came third in the Computer Science Olympiad in Melfi? He was the only entrant from his school.'],
    ['Giovanni ha scritto in meno di dieci giorni un software con cui la Provincia di Milano gestiva fondi per le famiglie?', 'Giovanni wrote, in under ten days, the software the Province of Milan used to manage funds for families?'],
    ['Giovanni ha coordinato un\'app che mostrava le opere di una galleria di Londra in qualsiasi ambiente, con la realtà aumentata?', 'Giovanni coordinated an app that showed works from a London gallery in any real space, using augmented reality?'],
    ['ad Art Style, a Londra, i visitatori seguivano una guida basata su piccoli trasmettitori? L\'app era di Giovanni e del suo team.', 'at Art Style in London, visitors followed a guide driven by tiny transmitters? The app was built by Giovanni and his team.'],
    ['Giovanni ha lavorato alla sicurezza del software per le banche, su hardware che usa la crittografia RSA?', 'Giovanni worked on the security of banking software, on hardware that uses RSA encryption?'],
    ['Giovanni ha sviluppato sistemi transazionali per Poste Italiane, Telecom Italia e Terna?', 'Giovanni developed transactional systems for Poste Italiane, Telecom Italia and Terna?'],
    ['Giovanni ha portato nel cloud un\'azienda di macchine movimento terra, che è arrivata a trattare dieci volte più mezzi all\'anno?', 'Giovanni moved an earthmoving machinery company to the cloud, and it went on to handle ten times as many vehicles a year?'],
    ['Giovanni lavorava a progetti di intelligenza artificiale per la produzione già tra il 2008 e il 2009?', 'Giovanni was already working on artificial intelligence projects for production between 2008 and 2009?'],
    ['nel 2006 Giovanni ha insegnato informatica di base a persone con disabilità?', 'in 2006 Giovanni taught basic computing to people with disabilities?'],
    ['Giovanni ha iniziato come sviluppatore web nel 2002, a Turi, mentre studiava all\'università?', 'Giovanni started out as a web developer in Turi in 2002, while still at university?'],
    ['nel 2003 Giovanni ha cominciato a costruire un CMS in PHP e MySQL per il Lions Club di Conversano?', 'in 2003 Giovanni started building a CMS in PHP and MySQL for the Lions Club of Conversano?'],
    ['Giovanni si è laureato in Informatica a Bari con 110 su 110?', 'Giovanni graduated in Computer Science in Bari with full marks, 110 out of 110?'],
    ['Giovanni è socio del CAI? In montagna preferisce andare in compagnia.', 'Giovanni is a member of the Italian Alpine Club? He prefers the mountains in good company.'],
    ['ogni anno Giovanni organizza una mostra con i circoli fotografici della provincia?', 'every year Giovanni organises an exhibition with the photography clubs of his province?'],
    ['la fotografia per Giovanni è stata anche un lavoro, con Airbnb, e poi un progetto divulgativo, CorsoFotografico.com?', 'photography was also a job for Giovanni, with Airbnb, and later a teaching project, CorsoFotografico.com?'],
    ['Giovanni ha contribuito a un podcast dedicato alla fotografia?', 'Giovanni contributed to a podcast about photography?'],
    ['Giovanni pratica CrossFit? Non a livello agonistico: i draghi li lascia a te.', 'Giovanni does CrossFit? Not competitively: he leaves the dragons to you.'],
    ['nei progetti SCRUM Giovanni ha ricoperto tutti e tre i ruoli: Product Owner, Scrum Master e sviluppatore?', 'in SCRUM projects Giovanni has filled all three roles: Product Owner, Scrum Master and developer?'],
    ['Giovanni è stato iscritto all\'elenco dei manager dell\'innovazione di Unioncamere?', 'Giovanni was listed in the Unioncamere register of innovation managers?'],
    ['al Comune di Terlizzi Giovanni ha portato a termine progetti digitali finanziati dal PNRR?', 'at the Municipality of Terlizzi, Giovanni delivered digital projects funded by Italy\'s recovery plan?'],
    ['Giovanni ha coordinato progetti di telemedicina, IoT e cybersecurity?', 'Giovanni has coordinated projects in telemedicine, IoT and cybersecurity?'],
    ['nell\'anno del Covid Giovanni curava il marketing di aziende del fitness?', 'in the year of Covid Giovanni ran marketing for fitness businesses?'],
    ['Giovanni ha coordinato gruppi di traduttori sparsi per tutta Italia?', 'Giovanni has coordinated groups of translators spread across Italy?'],
    ['qualcuno ha definito il modo di fare di Giovanni troppo "inglese"? Dice che alla fine ha sempre funzionato.', 'Giovanni\'s manner has been called too "English"? He says it has always worked out in the end.']
  ],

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
