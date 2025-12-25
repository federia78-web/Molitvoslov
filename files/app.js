// Service Worker Registration
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('Service Worker registrato'))
            .catch(err => console.log('Errore Service Worker:', err));
    });
}

// Prayer Data
const prayersData = {
    mattino: {
        title: "Preghiere del Mattino",
        prayers: [
            {
                title: "Invocazione Iniziale",
                text: `Nel nome del Padre e del Figlio e del santo Spirito. Amen.

Gloria a te, Dio nostro, gloria a te.

Re celeste, Paraclito, Spirito di verità, che sei ovunque presente e tutto ricolmi, Tesoro di beni e Dispensatore di vita, vieni e dimora in noi, e purificaci da ogni macchia e salva, o Buono, le nostre anime.

Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi. (3 volte)

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.`
            },
            {
                title: "Preghiera alla Santissima Trinità",
                text: `Tuttasanta Trinità, abbi pietà di noi; Signore, sii clemente coi nostri peccati; Sovrano, perdona le nostre iniquità; Santo, visita e guarisci le nostre infermità, per il tuo Nome.

Kyrie, eleison (3 volte).

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.`
            },
            {
                title: "Padre Nostro",
                text: `Padre nostro, che sei nei cieli, sia santificato il tuo Nome, venga il tuo regno; sia fatta la tua volontà, come in cielo, così sulla terra; dacci oggi il nostro pane quotidiano; e rimetti a noi i nostri debiti, come anche noi li rimettiamo ai nostri debitori; e non indurci in tentazione, ma liberaci dal maligno.

Per le preghiere dei Santi Padri nostri, Signore Gesù Cristo, Dio nostro, abbi pietà di noi. Amen.`
            },
            {
                title: "Tropari alla Santa Trinità",
                text: `Destatici dal sonno, noi ci prostriamo a te dinanzi, o Buono, e a te gridiamo l'inno degli angeli, o Potente: Santo, Santo, Santo sei, o Dio. Per la Deipara pietà di noi.

Gloria.

Mi hai alzato dal letto e dal sonno, Signore: illumina la mia mente e il mio cuore, e apri le mie labbra a cantarti, Trinità santa: Santo, Santo, Santo sei, o Dio. Per la Deipara pietà di noi.

E ora.

All'improvviso il Giudice verrà e le azioni di ciascuno saranno svelate; ma con timore gridiamo nel mezzo della notte: Santo, Santo, Santo sei, o Dio. Per la Deipara, pietà di noi.

Kyrie, eleison (12 volte).`
            },
            {
                title: "Preghiera di San Basilio il Grande",
                text: `Ti benediciamo, Dio altissimo e Signore di misericordia, che fai sempre con noi cose grandi e inscrutabili, gloriose e terribili, senza numero, e ci hai concesso il sonno per riposare la nostra debolezza e alleviare le fatiche della carne piena di affanni. Ti ringraziamo perché non ci hai fatto perire con le nostre iniquità, ma come sempre ti sei dimostrato amico degli uomini e ci hai sollevati dalla disperazione, per glorificare la tua potenza. 

Perciò imploriamo la tua immensa bontà: illumina i pensieri, gli occhi e la mente e rialzali dal sonno pesante della pigrizia. Apri le nostre labbra e riempile della tua lode, affinché senza interruzione possiamo cantare e confessare te, o Dio, che sei glorificato in tutti e da tutti: Padre aprimordio, con l'unigenito tuo Figlio, e il tuttosanto, buono e vivificante tuo Spirito, ora e sempre, e nei secoli dei secoli. Amen.`
            },
            {
                title: "Salmo 50",
                text: `Abbi pietà di me, o Dio, secondo la tua grande misericordia, e secondo la moltitudine delle tue compassioni cancella il mio delitto. Appieno lavami dalla mia iniquità e purificami dal mio peccato. 

Poiché conosco la mia iniquità e il mio peccato è di continuo innanzi a me. Contro te solo ho peccato e il male al tuo cospetto ho fatto, così che Tu sia giustificato con le tue parole e vinca allorché sei giudicato.

Cuore puro crea in me, o Dio, e spirito retto rinnova nelle mie viscere. Non respingermi dal tuo volto, e lo Spirito tuo santo non rimuovere da me. Rendimi l'esultanza della tua salvezza e confermami con lo Spirito sovrano.

Signore, schiudi le mie labbra, e la mia bocca annunzierà la tua lode. Poiché se tu avessi voluto un sacrificio, l'avrei pur dato: degli olocausti non ti compiacerai. Sacrificio a Dio è uno spirito contrito. Un cuore contrito e umiliato, Dio non lo sprezzerà.`
            },
            {
                title: "Simbolo della Fede",
                text: `Credo in un unico Dio, Padre Onnipotente, Creatore del cielo e della terra, e di tutte le cose visibili e invisibili.

E in un unico Signore, Gesù Cristo, Figlio di Dio, l'Unigenito, il generato dal Padre prima di tutti i secoli. Luce da Luce; Dio vero da Dio vero; generato, non creato; Coessenziale al Padre; mediante cui tutte le cose furono create.

Che per noi uomini e per la nostra salvezza discese dai Cieli e si incarnò dello Spirito Santo e della Vergine Maria, e si fece uomo.

E fu crocifisso per noi sotto Ponzio Pilato, e soffrì, e fu sepolto.

E risuscitò il terzo giorno, secondo le Scritture.

E risalì ai cieli e siede alla destra del Padre.

E ancora verrà con gloria a giudicare i vivi e morti; il cui Regno non avrà fine.

E nello Spirito, che è santo, Signore, Vivifico, procede dal Padre, insieme col Padre e col Figlio è adorato e glorificato, e parlò per mezzo dei profeti.

E nell'Unica Santa Cattolica e Apostolica Chiesa.

Confesso un unico battesimo per la remissione dei peccati.

Aspetto la risurrezione dei morti.

E la vita del secolo venturo. Amen.`
            },
            {
                title: "Preghiera alla Madre di Dio",
                text: `Gloriosissima Madre di Cristo Dio, semprevergine e benedetta, offri la nostra preghiera al Figlio tuo e Dio nostro, e chiedigli di salvare per mezzo tuo le nostre anime.

Mia speranza è il Padre, mio rifugio è il Figlio, mia protezione è il santo Spirito: Trinità santa, gloria a te.

Ogni speranza ripongo in te, Madre di Dio, custodiscimi al tuo riparo.

Degno davvero è dir di te beata, la Deipara semprebeata, tuttaimmacolata e Madre del nostro Dio. Più insigne dei Cherubini e senza confronto più gloriosa dei Serafini, in modo incorruttibile Dio Verbo hai partorito, la realmente Deipara in te noi magnifichiamo.`
            },
            {
                title: "Preghiera all'Angelo Custode",
                text: `Angelo santo, preposto alla custodia della mia anima miserabile e dell'infelice mia vita, non abbandonare me peccatore e non allontanarti da me per la mia dissolutezza, non lasciare posto al maligno che cerca di impadronirsi di me con la seduzione di questo corpo mortale. 

Fortifica il mio debole braccio e conducimi nella via della salvezza. Si, Santo Angelo di Dio, custode dell'anima mia e del mio corpo miserabili, perdonami tutto ciò in cui ti ho offeso tutti i giorni della mia vita; se ho peccato nel giorno trascorso, proteggimi in questa notte, e preservami contro ogni tentazione nemica, in modo che non attiri la collera del mio Dio peccando; prega per me il Signore, affinché mi mantenga nel suo santo timore e faccia di me un servitore degno della sua bontà.`
            },
            {
                title: "Preghiera per il Giorno",
                text: `Signore, concedimi di andare incontro con animo sereno a tutto ciò che mi apporterà il giorno che viene. Concedimi di affidarmi completamente alla Tua Santa Volontà. In ogni ora di questa giornata istruiscimi e sostienimi in tutto. 

Qualsiasi notizia abbia a ricevere nel corso di questo giorno, insegnami ad accoglierla con animo sereno e con la ferma convinzione che tutto accade secondo la tua Santa Volontà. 

In tutte le mie azioni e parole, guida i miei pensieri e i miei sentimenti. In tutti i casi imprevisti fa che non dimentichi che tutto è mandato da Te. 

Insegnami ad agire in modo retto e ragionevole con ogni membro della mia famiglia, senza amareggiare né turbare nessuno. 

Signore, dammi la forza di sopportare la fatica del giorno che viene e tutto ciò che mi accadrà. Guida la mia volontà e insegnami a pregare, a sperare, a credere, ad amare, a sopportare e a perdonare. Amen.`
            }
        ]
    },
    sera: {
        title: "Preghiere della Sera",
        prayers: [
            {
                title: "Preghiere Introduttive",
                text: `Per le preghiere dei Santi Padri nostri, Signore Gesù Cristo, Dio nostro, abbi pietà di noi. Amen.

Gloria a te, Dio nostro, gloria a te.

Re celeste, Paraclito, Spirito di verità, che sei ovunque presente e tutto ricolmi, Tesoro di beni e Dispensatore di vita, vieni e dimora in noi, e purificaci da ogni macchia e salva, o Buono, le nostre anime.

Santo Dio, Santo Forte, Santo Immortale, abbi pietà di noi. (3 volte)

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.`
            },
            {
                title: "Salmo 50",
                text: `Abbi pietà di me, o Dio, secondo la tua grande misericordia, e secondo la moltitudine delle tue compassioni cancella il mio delitto. Appieno lavami dalla mia iniquità e purificami dal mio peccato. 

Poiché conosco la mia iniquità e il mio peccato è di continuo innanzi a me. Contro te solo ho peccato e il male al tuo cospetto ho fatto.

Cuore puro crea in me, o Dio, e spirito retto rinnova nelle mie viscere. Non respingermi dal tuo volto, e lo Spirito tuo santo non rimuovere da me. Rendimi l'esultanza della tua salvezza e confermami con lo Spirito sovrano.

Signore, schiudi le mie labbra, e la mia bocca annunzierà la tua lode.`
            },
            {
                title: "Salmo 142",
                text: `Signore, ascolta la mia preghiera, porgi orecchio alla mia supplica nella tua verità, esaudiscimi nella tua giustizia. E non entrare in giudizio col tuo servo, poiché non sarà giustificato innanzi a te alcun vivente.

Mi sono ricordato dei giorni antichi e ho meditato su tutte le tue opere, sulle azioni delle tue mani meditavo. Ho steso a te le mie mani: la mia anima, come terra arida, a te.

Presto esaudiscimi, Signore, è venuto meno il mio spirito. Fammi sentire al mattino la tua misericordia, poiché in te ho sperato. Fammi conoscere, Signore, la via su cui camminare, perché a te ho elevato l'anima mia.

Insegnami a fare la tua volontà, perché sei tu il mio Dio: il tuo spirito buono mi guiderà nella via retta.`
            },
            {
                title: "Preghiera della Sera",
                text: `Tu che in ogni tempo e in ogni ora in cielo e sulla terra sei adorato e glorificato, Cristo Dio longanime, abbondante di misericordie e di benignità, tu ami i giusti e hai pietà dei peccatori, chiami tutti alla salvezza con la promessa dei beni futuri: tu stesso, Signore, accogli anche le nostre preghiere a quest'ora e dirigi la nostra vita verso i tuoi comandamenti. 

Santifica le nostre anime, rendi casti i nostri corpi, rettifica i ragionamenti, purifica i pensieri, e liberaci da ogni afflizione, male e sofferenza. Facci baluardo con i tuoi angeli santi, per farci giungere difesi e guidati dalla loro scorta all'unità della fede e alla conoscenza della tua gloria inaccessibile; poiché tu sei benedetto nei secoli dei secoli. Amen.`
            },
            {
                title: "Preghiera alla Tuttasanta Deipara",
                text: `Immacolata, incontaminata, incorrotta e casta Vergine, Sposa di Dio, Sovrana, tu hai unito Dio Verbo agli uomini con il tuo parto straordinario, e congiunto ai cieli la natura della nostra stirpe che ne era stata scacciata; tu sei l'unica speranza dei disperati e l'aiuto dei combattuti, sollecito soccorso di chi ricorre a te e rifugio di tutti i cristiani.

Non detestarmi, peccatore ed esecrabile come sono, rovinato da pensieri, parole e atti riprovevoli e reso nella mente schiavo dei piaceri della vita per colpa della pigrizia; eppure, da Madre del Dio amico degli uomini, con lo stesso amore muoviti a compassione di me peccatore e dissoluto, e accetta la preghiera che ti offrono le mie vili labbra.

Nella vita presente sii per me fervida avvocata, aiuto e baluardo contro le incursioni degli avversari e guidami alla salvezza; al momento della mia dipartita prenditi cura della mia misera anima e tienila lontana dalla tenebrosa vista dei demoni malvagi.`
            },
            {
                title: "Preghiera al Signore Gesù Cristo",
                text: `E dacci, Sovrano, ora che ci volgiamo al sonno, il riposo del corpo e dell'anima, custodiscici dal cupo sonno del peccato, come da ogni voluttà del buio e della notte. Calma gli impulsi delle passioni, spegni i dardi fiammeggianti del maligno diretti con inganno contro di noi; seda le ribellioni della nostra carne e sopisci ogni pensiero terreno e materiale. 

Donaci, o Dio, anche una mente vigile, un pensiero prudente, un cuore sobrio, un sonno leggero, al riparo da ogni fantasia satanica. E facci alzare al momento della preghiera, rafforzati nei tuoi comandamenti, serbando in noi stessi memoria intatta dei tuoi giudizi. 

Donaci di dedicare tutta la notte al canto della tua gloria per inneggiare, benedire e glorificare il tuttoinsigne e magnifico tuo nome: del Padre, e del Figlio, e del santo Spirito, ora e sempre, e nei secoli dei secoli. Amen.`
            },
            {
                title: "Ave Maria Ortodossa",
                text: `Deipara Vergine, gioisci, colmata di grazia Maria, il Signore è con te. Tu sei benedetta tra le donne e benedetto è il frutto del tuo seno, poiché hai partorito il Salvatore delle anime nostre. (3 volte)`
            },
            {
                title: "Preghiera Conclusiva",
                text: `Per le preghiere dei Santi Padri nostri, Signore Gesù Cristo, Dio nostro, abbi pietà di noi. Amen.`
            }
        ]
    },
    pasti: {
        title: "Preghiere prima e dopo i Pasti",
        prayers: [
            {
                title: "Prima del Pranzo",
                text: `Padre nostro, che sei nei cieli, sia santificato il tuo Nome, venga il tuo regno; sia fatta la tua volontà, come in cielo, così sulla terra; dacci oggi il nostro pane quotidiano; e rimetti a noi i nostri debiti, come anche noi li rimettiamo ai nostri debitori; e non indurci in tentazione, ma liberaci dal maligno.

Gloria al Padre, e al Figlio, e al Santo Spirito; e ora e sempre, e nei secoli dei secoli. Amen

Kyrie eleison (tre volte).

Cristo Dio, benedici il cibo e la bevanda dei tuoi servi, Tu che sei Santo, in ogni tempo, e ora e sempre, e nei secoli dei secoli.`
            },
            {
                title: "Dopo il Pranzo",
                text: `Ti rendiamo grazie, Cristo Dio nostro, per averci saziati dei tuoi beni terreni: non privarci del tuo Regno sovracceleste, anzi, come comparivi tra i tuoi discepoli dando loro la pace, o Salvatore, così vieni tra di noi e salvaci.

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.

Kyrie elèison. (tre volte)

Benedetto è Dio, che usa misericordia verso di noi e ci nutre dei suoi ricchi doni per la sua grazia e il suo amore per gli uomini in ogni tempo, e ora e sempre e nei secoli dei secoli.`
            },
            {
                title: "Prima della Cena",
                text: `Mangeranno i miseri e si sazieranno, e loderanno il Signore quanti lo cercano: vivranno i loro cuori nei secoli dei secoli.

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.

Kyrie elèison. (tre volte)

Cristo Dio, benedici il cibo e la bevanda dei tuoi servi, Tu che sei Santo, in ogni tempo, e ora e sempre, e nei secoli dei secoli.`
            },
            {
                title: "Dopo la Cena",
                text: `Ci hai rallegrato, Signore, con le tue creature, e con le opere delle tue mani esulteremo. È stata segnata su di noi la luce del tuo volto, Signore. Hai dato esultanza al nostro cuore. con il frutto del grano, del vino e dell'olio ci siamo saziati. In pace a un tempo ci coricheremo e dormiremo poiché Tu, Signore, da solo, ci hai fatto abitare nella speranza.

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre e nei secoli dei secoli. Amen.

Kyrie elèison. (tre volte)

Dio è con noi, Egli che usa misericordia verso di noi e ci nutre dei suoi ricchi doni per la sua grazia e il suo amore per gli uomini in ogni tempo, e ora e sempre e nei secoli dei secoli.`
            }
        ]
    },
    altre: {
        title: "Altre Preghiere",
        prayers: [
            {
                title: "Preghiera di Sant'Efrem il Siro (Quaresima)",
                text: `<em>Questa preghiera è da recitarsi durante il Grande e Santo Digiuno, eccetto il Sabato e la Domenica.</em>

Signore e Sovrano della mia vita, non darmi uno spirito di pigrizia, di futilità, di brama di dominio, di vaniloquio. (Prostrazione)

Fa' invece grazia a me, tuo servo, di uno spirito di assennatezza, di umiltà, di tolleranza, di amore. (Prostrazione)

Sì, Signore e Re, dammi di vedere le mie colpe e di non condannare il mio fratello; poiché tu sei benedetto nei secoli dei secoli. (Prostrazione)

<em>Si fanno quindi dodici prostrazioni. Quindi si ripete l'intera preghiera e si fa una prostrazione al versetto conclusivo.</em>`
            },
            {
                title: "Dossologia",
                text: `Gloria negli eccelsi a Dio, e sulla terra pace, tra gli uomini benevolenza. Noi ti lodiamo, ti benediciamo, ti adoriamo, ti glorifichiamo, ti rendiamo grazie per la tua grande gloria.

Signore, Re sovraceleste, Dio Padre onnipotente; Signore, Figlio unigenito Gesù Cristo, e santo Spirito. Signore Dio, Agnello di Dio, Figlio del Padre, tu che togli i peccati del mondo, abbi misericordia di noi, tu che togli i peccati del mondo, accogli la nostra preghiera, tu che siedi alla destra del Padre, abbi misericordia di noi. 

Poiché sei tu il solo Santo, sei tu il solo Signore, Gesù Cristo, nella gloria di Dio Padre. Amen.`
            },
            {
                title: "Preghiera per gli Altri",
                text: `Perdona, Signore, coloro che ci odiano e che ci hanno offesi. Fa' del bene a chi ci ha fatto del bene. Ai nostri fratelli e parenti dona quanto chiedono per la salvezza e la vita eterna. 

Visita coloro che giacciono nella malattia e dona loro la guarigione. Orienta coloro che sono in mare. Accompagna quelli che sono in viaggio. Combatti insieme con tutti i cristiani ortodossi. Soccorri chi governa. 

Dà la remissione dei peccati a chi ci ha assistito e ha avuto pietà di noi. Abbi pietà, secondo la Tua grande misericordia, di quanti hanno raccomandato a noi indegni di pregare per loro. 

Ricordati, Signore, dei nostri padri e fratelli defunti e dà loro il riposo là dove brilla la luce del Tuo Volto. Ricordati, Signore, dei nostri fratelli in prigionia e liberali da ogni avversità. 

Ricordati, Signore, di quanti portano doni e fanno belle opere nelle Tue sante chiese, dà loro quanto chiedono per la salvezza e la vita eterna.`
            },
            {
                title: "Magnifica la Madre di Dio",
                text: `Degno davvero è dir di te beata, la Deìpara semprebeata, tuttaimmacolata e Madre del nostro Dio. Più insigne dei Cherubini e senza confronto più gloriosa dei Serafini, in modo incorruttibile Dio Verbo hai partorito, la realmente Deipara in te noi magnifichiamo.

Gloria al Padre e al Figlio e al santo Spirito, e ora e sempre nei secoli dei secoli. Amen.

Kyrie, eleison (3 volte).`
            }
        ]
    }
};

// State
let favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderCategories();
    setupEventListeners();
    setupDarkMode();
    setupInstallPrompt();
});

function renderCategories(searchTerm = '') {
    const container = document.getElementById('categories-container');
    container.innerHTML = '';
    
    let hasResults = false;
    
    Object.entries(prayersData).forEach(([categoryId, categoryData]) => {
        const filteredPrayers = categoryData.prayers.filter(prayer => 
            searchTerm === '' || 
            prayer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            prayer.text.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (filteredPrayers.length > 0) {
            hasResults = true;
            const categoryEl = createCategoryElement(categoryId, categoryData, filteredPrayers);
            container.appendChild(categoryEl);
        }
    });
    
    if (!hasResults) {
        container.innerHTML = '<div class="no-results">Nessuna preghiera trovata</div>';
    }
}

function createCategoryElement(categoryId, categoryData, prayers) {
    const category = document.createElement('div');
    category.className = 'category';
    category.innerHTML = `
        <div class="category-header">
            <h2>${categoryData.title}</h2>
            <span class="expand-icon">▼</span>
        </div>
        <div class="prayers-list"></div>
    `;
    
    const prayersList = category.querySelector('.prayers-list');
    prayers.forEach((prayer, index) => {
        const prayerEl = createPrayerElement(categoryId, index, prayer);
        prayersList.appendChild(prayerEl);
    });
    
    category.querySelector('.category-header').addEventListener('click', () => {
        category.classList.toggle('expanded');
    });
    
    return category;
}

function createPrayerElement(categoryId, index, prayer) {
    const prayerId = `${categoryId}-${index}`;
    const isFavorite = favorites.includes(prayerId);
    
    const prayerEl = document.createElement('div');
    prayerEl.className = 'prayer-item';
    prayerEl.innerHTML = `
        <div class="prayer-title">
            <h3>${prayer.title}</h3>
            <button class="favorite-btn" data-prayer-id="${prayerId}">
                ${isFavorite ? '★' : '☆'}
            </button>
        </div>
        <div class="prayer-content">
            <div class="prayer-text">${prayer.text}</div>
        </div>
    `;
    
    prayerEl.querySelector('.prayer-title').addEventListener('click', (e) => {
        if (!e.target.classList.contains('favorite-btn')) {
            prayerEl.classList.toggle('expanded');
        }
    });
    
    prayerEl.querySelector('.favorite-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(prayerId);
    });
    
    return prayerEl;
}

function toggleFavorite(prayerId) {
    const index = favorites.indexOf(prayerId);
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(prayerId);
    }
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderCategories(document.getElementById('search-input').value);
}

function setupEventListeners() {
    document.getElementById('search-input').addEventListener('input', (e) => {
        renderCategories(e.target.value);
    });
    
    document.getElementById('favorites-btn').addEventListener('click', showFavorites);
    document.getElementById('dark-mode-btn').addEventListener('click', toggleDarkMode);
    
    document.querySelector('.close-modal').addEventListener('click', () => {
        document.getElementById('favorites-modal').classList.remove('active');
    });
    
    document.getElementById('favorites-modal').addEventListener('click', (e) => {
        if (e.target.id === 'favorites-modal') {
            e.target.classList.remove('active');
        }
    });
}

function showFavorites() {
    const modal = document.getElementById('favorites-modal');
    const list = document.getElementById('favorites-list');
    
    if (favorites.length === 0) {
        list.innerHTML = '<p style="text-align: center; padding: 2rem; font-style: italic;">Nessuna preghiera salvata</p>';
    } else {
        list.innerHTML = '';
        favorites.forEach(prayerId => {
            const [categoryId, prayerIndex] = prayerId.split('-');
            const prayer = prayersData[categoryId].prayers[parseInt(prayerIndex)];
            
            const item = document.createElement('div');
            item.style.marginBottom = '1.5rem';
            item.innerHTML = `
                <h3 style="color: var(--accent-color); margin-bottom: 0.5rem;">${prayer.title}</h3>
                <p style="font-size: 0.9rem; font-style: italic; color: var(--text-color); opacity: 0.7;">
                    ${prayersData[categoryId].title}
                </p>
            `;
            list.appendChild(item);
        });
    }
    
    modal.classList.add('active');
}

function setupDarkMode() {
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

function setupInstallPrompt() {
    let deferredPrompt;
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        
        const installPrompt = document.getElementById('install-prompt');
        installPrompt.classList.add('show');
        
        installPrompt.querySelector('button').addEventListener('click', () => {
            installPrompt.classList.remove('show');
            deferredPrompt.prompt();
            deferredPrompt.userChoice.then((choiceResult) => {
                deferredPrompt = null;
            });
        });
    });
}