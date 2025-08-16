// Disney Personality Matcher - JavaScript

class DisneyPersonalityMatcher {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.characters = this.initializeCharacters();
        this.questions = this.initializeQuestions();
        this.currentScreen = 'homepage';
        
        this.initializeEventListeners();
        this.loadSavedResults();
    }

    initializeCharacters() {
        return {
            topolino: {
                nome: "Topolino",
                categoria: "Topolinia - Eroi",
                spiegazione: "Sei il tipo che vuole salvare il mondo ma si ferma ad aiutare ogni vecchietta ad attraversare la strada",
                tratti: ["ottimista", "coraggioso", "altruista", "determinato"]
            },
            minnie: {
                nome: "Minnie",
                categoria: "Topolinia - Eroi",
                spiegazione: "Hai sempre tutto sotto controllo, tranne quando Topolino combina qualche guaio e devi correre ai ripari",
                tratti: ["organizzata", "paziente", "elegante", "pratica"]
            },
            pippo: {
                nome: "Pippo",
                categoria: "Topolinia - Eroi",
                spiegazione: "Sei il tipo che fa tutto con le migliori intenzioni ma riesce a trasformare anche fare la spesa in una missione impossibile",
                tratti: ["goffo", "ottimista", "leale", "sognatore"]
            },
            pluto: {
                nome: "Pluto",
                categoria: "Topolinia - Eroi",
                spiegazione: "Fedele come un cane, letteralmente. Ti fidi ciecamente degli altri anche quando tutti ti dicono che sbagli",
                tratti: ["fedele", "ingenuo", "affettuoso", "istintivo"]
            },
            clarabella: {
                nome: "Clarabella",
                categoria: "Topolinia - Personaggi Secondari",
                spiegazione: "Sai tutto di tutti e non riesci proprio a tenere la bocca chiusa, ma almeno lo fai con simpatia",
                tratti: ["pettegola", "socievole", "curiosa", "chiacchierona"]
            },
            orazio: {
                nome: "Orazio",
                categoria: "Topolinia - Personaggi Secondari",
                spiegazione: "Sei il migliore amico di tutti, quello che c'è sempre ma che nessuno si ricorda mai di chiamare",
                tratti: ["leale", "dimenticabile", "affidabile", "modesto"]
            },
            basettoni: {
                nome: "Commissario Basettoni",
                categoria: "Topolinia - Personaggi Secondari",
                spiegazione: "Pensi di essere un investigatore ma anche un bambino di 5 anni risolverebbe i tuoi casi prima di te",
                tratti: ["confuso", "determinato", "onesto", "ingenuo"]
            },
            etabeta: {
                nome: "Eta Beta",
                categoria: "Topolinia - Personaggi Secondari",
                spiegazione: "Vieni dal futuro ma sembra che la tecnologia ti abbia dimenticato lungo la strada",
                tratti: ["tecnologico", "confuso", "gentile", "nostalgico"]
            },
            gambadilegno: {
                nome: "Pietro Gambadilegno",
                categoria: "Topolinia - Cattivi",
                spiegazione: "Ti piace essere il cattivo della situazione ma sei così maldestro che i tuoi piani finiscono sempre per aiutare qualcun altro",
                tratti: ["maldestro", "cattivo", "persistente", "sfortunato"]
            },
            macchinera: {
                nome: "Macchia Nera",
                categoria: "Topolinia - Cattivi",
                spiegazione: "Hai sempre un piano diabolico pronto, peccato che di solito coinvolga conquistare il mondo partendo dal negozio sotto casa",
                tratti: ["megalomane", "teatrale", "creativo", "ambizioso"]
            },
            paperino: {
                nome: "Paperino",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Hai una fortuna talmente sfacciata nel essere sfortunato che è diventata quasi un'arte",
                tratti: ["sfortunato", "irascibile", "tenace", "affettuoso"]
            },
            paperina: {
                nome: "Paperina",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Sei elegante e sofisticata ma quando ti arrabbi fai paura anche a un marine",
                tratti: ["elegante", "forte", "determinata", "raffinata"]
            },
            quiquoqua: {
                nome: "Qui Quo Qua",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Hai sempre la risposta pronta e la soluzione a tutto, tranne che ai tuoi problemi personali",
                tratti: ["intelligenti", "preparati", "uniti", "avventurosi"]
            },
            paperone: {
                nome: "Paperon de Paperoni",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Il tuo conto in banca potrebbe anche essere in rosso, ma tu continui a sognare di nuotare in una piscina di monete d'oro",
                tratti: ["avaro", "determinato", "avventuroso", "orgoglioso"]
            },
            gastone: {
                nome: "Gastone Paperone",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Sei convinto che la fortuna sia dalla tua parte, peccato che spesso la tua 'fortuna' coincida con la sfortuna altrui",
                tratti: ["fortunato", "pigro", "vanitoso", "spensierato"]
            },
            archimede: {
                nome: "Archimede Pitagorico",
                categoria: "Paperopoli - Eroi",
                spiegazione: "Sei un genio delle invenzioni ma non sai nemmeno come funziona l'apriscatole",
                tratti: ["geniale", "distratto", "inventivo", "sognatore"]
            },
            bassotti: {
                nome: "Banda Bassotti",
                categoria: "Paperopoli - Cattivi",
                spiegazione: "Organizzi piani elaboratissimi per evitare il lavoro, quando lavorare onestamente ti costerebbe la metà della fatica",
                tratti: ["pigri", "creativi", "testardi", "fraterni"]
            },
            rockerduck: {
                nome: "Rockerduck",
                categoria: "Paperopoli - Cattivi",
                spiegazione: "Hai sempre un asso nella manica, peccato che di solito sia una carta da briscola in una partita a poker",
                tratti: ["ricco", "competitivo", "arrogante", "calcolatore"]
            },
            cuordipietra: {
                nome: "Cuordipietra",
                categoria: "Paperopoli - Cattivi",
                spiegazione: "Sei talmente tirchio che conti i chicchi di riso nel risotto, ma poi ti stupisci se nessuno ti invita a cena",
                tratti: ["tirchio", "cattivo", "calcolatore", "solitario"]
            }
        };
    }

    initializeQuestions() {
        return [
            {
                id: 1,
                testo: "Come affronti una sfida difficile?",
                tipo: "multiple",
                icona: "💪",
                opzioni: [
                    {testo: "A testa bassa con determinazione", punteggi: {topolino: 3, paperino: 2, paperone: 2}},
                    {testo: "Cerco aiuto da amici e famiglia", punteggi: {minnie: 3, pippo: 2, pluto: 2}},
                    {testo: "Faccio un piano dettagliato", punteggi: {paperone: 3, archimede: 2, quiquoqua: 2}},
                    {testo: "Spero che la fortuna mi aiuti", punteggi: {gastone: 3, pippo: 1}}
                ]
            },
            {
                id: 2,
                testo: "Qual è la tua priorità nella vita?",
                tipo: "multiple",
                icona: "🎯",
                opzioni: [
                    {testo: "Famiglia e amici", punteggi: {topolino: 3, paperino: 3, pluto: 2}},
                    {testo: "Successo e ricchezza", punteggi: {paperone: 3, rockerduck: 3, cuordipietra: 2}},
                    {testo: "Divertimento e avventure", punteggi: {pippo: 3, gastone: 2, quiquoqua: 2}},
                    {testo: "Conoscenza e scoperte", punteggi: {archimede: 3, quiquoqua: 2}}
                ]
            },
            {
                id: 3,
                testo: "Come ti comporti in gruppo?",
                tipo: "multiple",
                icona: "👥",
                opzioni: [
                    {testo: "Sono il leader naturale", punteggi: {topolino: 3, paperone: 2, rockerduck: 2}},
                    {testo: "Supporto e organizzo gli altri", punteggi: {minnie: 3, paperina: 2}},
                    {testo: "Sono il simpatico del gruppo", punteggi: {pippo: 3, gastone: 2}},
                    {testo: "Preferisco stare in disparte", punteggi: {archimede: 3, cuordipietra: 2}}
                ]
            },
            {
                id: 4,
                testo: "Cosa fai nel tempo libero?",
                tipo: "checkbox",
                icona: "🎮",
                opzioni: [
                    {testo: "Leggo e studio", punteggi: {archimede: 2, quiquoqua: 2}},
                    {testo: "Sport e attività fisica", punteggi: {topolino: 2, paperino: 1}},
                    {testo: "Shopping e moda", punteggi: {minnie: 2, paperina: 2, gastone: 1}},
                    {testo: "Invento cose nuove", punteggi: {archimede: 3, bassotti: 1}},
                    {testo: "Conto i soldi", punteggi: {paperone: 3, cuordipietra: 3}}
                ]
            },
            {
                id: 5,
                testo: "Come reagisci agli imprevisti?",
                tipo: "multiple",
                icona: "⚡",
                opzioni: [
                    {testo: "Mi adatto velocemente", punteggi: {topolino: 3, gastone: 2}},
                    {testo: "Mi innervo facilmente", punteggi: {paperino: 3, gambadilegno: 2}},
                    {testo: "Cerco una soluzione logica", punteggi: {archimede: 3, quiquoqua: 2}},
                    {testo: "Vado nel panico", punteggi: {pippo: 3, basettoni: 2}}
                ]
            },
            {
                id: 6,
                testo: "Preferisci essere al centro dell'attenzione o nell'ombra?",
                tipo: "slider",
                icona: "🌟",
                min: 0,
                max: 100,
                labels: ["Nell'ombra", "Centro dell'attenzione"],
                punteggi: function(value) {
                    const scores = {};
                    if (value < 30) {
                        scores.archimede = 3;
                        scores.pluto = 2;
                        scores.orazio = 2;
                    } else if (value > 70) {
                        scores.gastone = 3;
                        scores.paperino = 2;
                        scores.rockerduck = 2;
                    } else {
                        scores.topolino = 2;
                        scores.minnie = 2;
                    }
                    return scores;
                }
            },
            {
                id: 7,
                testo: "Come gestisci il denaro?",
                tipo: "multiple",
                icona: "💰",
                opzioni: [
                    {testo: "Lo risparmio scrupolosamente", punteggi: {paperone: 3, cuordipietra: 3}},
                    {testo: "Lo spendo per cose utili", punteggi: {minnie: 3, archimede: 2}},
                    {testo: "Lo spendo senza pensarci", punteggi: {gastone: 3, pippo: 2}},
                    {testo: "Cerco modi creativi per guadagnarlo", punteggi: {bassotti: 3, rockerduck: 2}}
                ]
            },
            {
                id: 8,
                testo: "Qual è il tuo rapporto con la tecnologia?",
                tipo: "multiple",
                icona: "🔧",
                opzioni: [
                    {testo: "Sono un genio della tecnologia", punteggi: {archimede: 3, quiquoqua: 2}},
                    {testo: "La uso quando serve", punteggi: {topolino: 2, minnie: 2}},
                    {testo: "Mi confonde spesso", punteggi: {pippo: 3, etabeta: 2}},
                    {testo: "Preferisco i metodi tradizionali", punteggi: {paperone: 2, paperino: 2}}
                ]
            },
            {
                id: 9,
                testo: "Come affronti i conflitti?",
                tipo: "multiple",
                icona: "⚔️",
                opzioni: [
                    {testo: "Li risolvo con il dialogo", punteggi: {topolino: 3, minnie: 2}},
                    {testo: "Mi arrabbio subito", punteggi: {paperino: 3, paperina: 2}},
                    {testo: "Li evito completamente", punteggi: {pippo: 2, gastone: 2}},
                    {testo: "Li uso a mio vantaggio", punteggi: {rockerduck: 3, bassotti: 2}}
                ]
            },
            {
                id: 10,
                testo: "Cosa ti motiva di più?",
                tipo: "multiple",
                icona: "🚀",
                opzioni: [
                    {testo: "Aiutare gli altri", punteggi: {topolino: 3, minnie: 2, pippo: 2}},
                    {testo: "Raggiungere il successo", punteggi: {paperone: 3, rockerduck: 2}},
                    {testo: "Divertirmi", punteggi: {gastone: 3, pippo: 2}},
                    {testo: "Scoprire cose nuove", punteggi: {archimede: 3, quiquoqua: 2}}
                ]
            },
            {
                id: 11,
                testo: "Come descrivi il tuo senso dell'umorismo?",
                tipo: "likert",
                icona: "😄",
                scala: [1, 2, 3, 4, 5],
                labels: ["Per niente divertente", "Poco", "Normale", "Molto", "Esilarante"],
                punteggi: function(value) {
                    const scores = {};
                    if (value <= 2) {
                        scores.paperone = 2;
                        scores.cuordipietra = 3;
                        scores.archimede = 1;
                    } else if (value >= 4) {
                        scores.pippo = 3;
                        scores.gastone = 2;
                        scores.bassotti = 2;
                    } else {
                        scores.topolino = 2;
                        scores.paperino = 2;
                    }
                    return scores;
                }
            },
            {
                id: 12,
                testo: "Quanto sei organizzato?",
                tipo: "slider",
                icona: "📋",
                min: 0,
                max: 100,
                labels: ["Caos totale", "Super organizzato"],
                punteggi: function(value) {
                    const scores = {};
                    if (value < 30) {
                        scores.pippo = 3;
                        scores.paperino = 2;
                        scores.archimede = 2;
                    } else if (value > 70) {
                        scores.minnie = 3;
                        scores.paperina = 2;
                        scores.paperone = 2;
                    } else {
                        scores.topolino = 2;
                        scores.quiquoqua = 2;
                    }
                    return scores;
                }
            },
            {
                id: 13,
                testo: "Come ti vedi in una situazione romantica?",
                tipo: "multiple",
                icona: "💕",
                opzioni: [
                    {testo: "Romantico tradizionale", punteggi: {topolino: 3, paperino: 2}},
                    {testo: "Elegante e sofisticato", punteggi: {minnie: 3, paperina: 3, gastone: 2}},
                    {testo: "Goffo ma sincero", punteggi: {pippo: 3, archimede: 2}},
                    {testo: "Non ci penso mai", punteggi: {paperone: 2, cuordipietra: 3}}
                ]
            },
            {
                id: 14,
                testo: "Qual è il tuo approccio al lavoro?",
                tipo: "multiple",
                icona: "💼",
                opzioni: [
                    {testo: "Lavoro sodo per raggiungere i miei obiettivi", punteggi: {topolino: 3, paperone: 3}},
                    {testo: "Faccio il mio dovere con precisione", punteggi: {minnie: 3, basettoni: 2}},
                    {testo: "Cerco di divertirmi mentre lavoro", punteggi: {pippo: 3, gastone: 1}},
                    {testo: "Evito il lavoro quando possibile", punteggi: {gastone: 3, bassotti: 3}}
                ]
            },
            {
                id: 15,
                testo: "Come reagisci alle critiche?",
                tipo: "multiple",
                icona: "🗣️",
                opzioni: [
                    {testo: "Le accetto e cerco di migliorare", punteggi: {topolino: 3, minnie: 2}},
                    {testo: "Mi arrabbio e discuto", punteggi: {paperino: 3, paperina: 2}},
                    {testo: "Le ignoro completamente", punteggi: {gastone: 3, pippo: 2}},
                    {testo: "Mi demoralizzo facilmente", punteggi: {pippo: 2, archimede: 2}}
                ]
            },
            {
                id: 16,
                testo: "Quanto sei competitivo?",
                tipo: "likert",
                icona: "🏆",
                scala: [1, 2, 3, 4, 5],
                labels: ["Per niente", "Poco", "Normale", "Molto", "Estremamente"],
                punteggi: function(value) {
                    const scores = {};
                    if (value <= 2) {
                        scores.pippo = 2;
                        scores.pluto = 2;
                        scores.archimede = 1;
                    } else if (value >= 4) {
                        scores.paperone = 3;
                        scores.rockerduck = 3;
                        scores.paperino = 2;
                    } else {
                        scores.topolino = 2;
                        scores.gastone = 1;
                    }
                    return scores;
                }
            },
            {
                id: 17,
                testo: "Come passi una giornata perfetta?",
                tipo: "multiple",
                icona: "🌅",
                opzioni: [
                    {testo: "Con famiglia e amici", punteggi: {topolino: 3, paperino: 2, pluto: 3}},
                    {testo: "Rilassandomi senza far nulla", punteggi: {gastone: 3, pippo: 2}},
                    {testo: "Lavorando su progetti interessanti", punteggi: {archimede: 3, minnie: 2}},
                    {testo: "Facendo soldi", punteggi: {paperone: 3, cuordipietra: 3}}
                ]
            },
            {
                id: 18,
                testo: "Qual è il tuo rapporto con le regole?",
                tipo: "multiple",
                icona: "📜",
                opzioni: [
                    {testo: "Le rispetto sempre", punteggi: {topolino: 3, basettoni: 3}},
                    {testo: "Le seguo quando hanno senso", punteggi: {minnie: 3, archimede: 2}},
                    {testo: "Le piego a mio favore", punteggi: {rockerduck: 3, bassotti: 2}},
                    {testo: "Le ignoro completamente", punteggi: {bassotti: 3, gambadilegno: 2}}
                ]
            },
            {
                id: 19,
                testo: "Come gestisci lo stress?",
                tipo: "checkbox",
                icona: "😰",
                opzioni: [
                    {testo: "Faccio esercizio fisico", punteggi: {topolino: 2, paperino: 1}},
                    {testo: "Parlo con gli amici", punteggi: {minnie: 2, clarabella: 2}},
                    {testo: "Mi isolo per un po'", punteggi: {archimede: 2, cuordipietra: 1}},
                    {testo: "Mangio troppo", punteggi: {pippo: 2, paperino: 1}},
                    {testo: "Divento più irascibile", punteggi: {paperino: 3, paperina: 2}}
                ]
            },
            {
                id: 20,
                testo: "Cosa apprezzi di più negli altri?",
                tipo: "multiple",
                icona: "❤️",
                opzioni: [
                    {testo: "L'onestà e la lealtà", punteggi: {topolino: 3, pluto: 3}},
                    {testo: "L'intelligenza", punteggi: {archimede: 3, quiquoqua: 2}},
                    {testo: "Il senso dell'umorismo", punteggi: {pippo: 3, gastone: 2}},
                    {testo: "Il successo e l'ambizione", punteggi: {paperone: 3, rockerduck: 2}}
                ]
            },
            {
                id: 21,
                testo: "Come prendi le decisioni importanti?",
                tipo: "multiple",
                icona: "🤔",
                opzioni: [
                    {testo: "Seguo il mio cuore", punteggi: {topolino: 3, paperino: 2}},
                    {testo: "Analizzo tutti i pro e i contro", punteggi: {archimede: 3, paperone: 2}},
                    {testo: "Chiedo consiglio agli altri", punteggi: {pippo: 3, minnie: 2}},
                    {testo: "Lascio decidere al destino", punteggi: {gastone: 3, pippo: 1}}
                ]
            },
            {
                id: 22,
                testo: "Quale di questi descrive meglio la tua filosofia di vita?",
                tipo: "multiple",
                icona: "🌟",
                opzioni: [
                    {testo: "Aiuta sempre gli altri", punteggi: {topolino: 3, minnie: 2}},
                    {testo: "Il successo richiede sacrifici", punteggi: {paperone: 3, rockerduck: 2}},
                    {testo: "La vita è un'avventura", punteggi: {pippo: 3, quiquoqua: 2}},
                    {testo: "La conoscenza è potere", punteggi: {archimede: 3, quiquoqua: 2}}
                ]
            }
        ];
    }

    initializeEventListeners() {
        // Wait for DOM to be fully loaded
        const startBtn = document.getElementById('startQuiz');
        const nextBtn = document.getElementById('nextQuestion');
        const prevBtn = document.getElementById('prevQuestion');
        const retakeBtn = document.getElementById('retakeQuiz');
        const viewAllBtn = document.getElementById('viewAllCharacters');
        const backHomeBtn = document.getElementById('backToHome');
        const shareBtn = document.getElementById('shareResult');
        
        if (startBtn) startBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log('Start quiz clicked');
            this.startQuiz();
        });
        
        if (nextBtn) nextBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.nextQuestion();
        });
        
        if (prevBtn) prevBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.prevQuestion();
        });
        
        if (retakeBtn) retakeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.retakeQuiz();
        });
        
        if (viewAllBtn) viewAllBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showAllCharacters();
        });
        
        if (backHomeBtn) backHomeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showScreen('homepage');
        });
        
        if (shareBtn) shareBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.openShareModal();
        });

        // Modal functionality
        const modalClose = document.querySelector('.modal-close');
        const shareModal = document.getElementById('shareModal');
        
        if (modalClose) modalClose.addEventListener('click', (e) => {
            e.preventDefault();
            this.closeShareModal();
        });
        
        if (shareModal) shareModal.addEventListener('click', (e) => {
            if (e.target.id === 'shareModal') this.closeShareModal();
        });

        // Filter buttons for characters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.filterCharacters(e.target.dataset.filter);
            });
        });

        this.populateAllCharacters();
    }

    startQuiz() {
        console.log('Starting quiz...');
        this.currentQuestion = 0;
        this.answers = {};
        this.showScreen('quiz');
        this.displayQuestion();
    }

    showScreen(screenName) {
        console.log(`Showing screen: ${screenName}`);
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const targetScreen = document.getElementById(screenName);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.currentScreen = screenName;
        } else {
            console.error(`Screen ${screenName} not found`);
        }
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestion];
        console.log(`Displaying question ${this.currentQuestion + 1}: ${question.testo}`);
        
        document.getElementById('questionText').textContent = question.testo;
        document.querySelector('.question-icon').textContent = question.icona;
        document.getElementById('progressText').textContent = `${this.currentQuestion + 1} / ${this.questions.length}`;
        document.getElementById('progressFill').style.width = `${((this.currentQuestion + 1) / this.questions.length) * 100}%`;

        const optionsContainer = document.getElementById('questionOptions');
        optionsContainer.innerHTML = '';

        if (question.tipo === 'multiple') {
            question.opzioni.forEach((opzione, index) => {
                const button = document.createElement('button');
                button.className = 'option-btn';
                button.textContent = opzione.testo;
                button.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.option-btn').forEach(btn => btn.classList.remove('selected'));
                    button.classList.add('selected');
                    this.answers[question.id] = {type: 'multiple', value: index, option: opzione};
                });

                if (this.answers[question.id] && this.answers[question.id].value === index) {
                    button.classList.add('selected');
                }

                optionsContainer.appendChild(button);
            });
        } else if (question.tipo === 'slider') {
            const sliderContainer = document.createElement('div');
            sliderContainer.className = 'slider-container';

            const slider = document.createElement('input');
            slider.type = 'range';
            slider.min = question.min;
            slider.max = question.max;
            slider.className = 'slider';
            slider.value = this.answers[question.id]?.value || 50;

            const labels = document.createElement('div');
            labels.className = 'slider-labels';
            labels.innerHTML = `<span>${question.labels[0]}</span><span>${question.labels[1]}</span>`;

            slider.addEventListener('input', () => {
                this.answers[question.id] = {type: 'slider', value: parseInt(slider.value)};
            });

            sliderContainer.appendChild(slider);
            sliderContainer.appendChild(labels);
            optionsContainer.appendChild(sliderContainer);

            // Initialize answer if not exists
            if (!this.answers[question.id]) {
                this.answers[question.id] = {type: 'slider', value: 50};
            }
        } else if (question.tipo === 'checkbox') {
            const checkboxGrid = document.createElement('div');
            checkboxGrid.className = 'checkbox-grid';

            question.opzioni.forEach((opzione, index) => {
                const checkboxOption = document.createElement('div');
                checkboxOption.className = 'checkbox-option';

                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.id = `checkbox-${index}`;
                checkbox.checked = this.answers[question.id]?.value?.includes(index) || false;

                const label = document.createElement('label');
                label.htmlFor = `checkbox-${index}`;
                label.textContent = opzione.testo;

                checkboxOption.appendChild(checkbox);
                checkboxOption.appendChild(label);

                checkboxOption.addEventListener('click', (e) => {
                    e.preventDefault();
                    checkbox.checked = !checkbox.checked;
                    checkboxOption.classList.toggle('checked', checkbox.checked);

                    if (!this.answers[question.id]) {
                        this.answers[question.id] = {type: 'checkbox', value: []};
                    }

                    if (checkbox.checked) {
                        this.answers[question.id].value.push(index);
                    } else {
                        this.answers[question.id].value = this.answers[question.id].value.filter(v => v !== index);
                    }
                });

                if (checkbox.checked) {
                    checkboxOption.classList.add('checked');
                }

                checkboxGrid.appendChild(checkboxOption);
            });

            optionsContainer.appendChild(checkboxGrid);
        } else if (question.tipo === 'likert') {
            const likertScale = document.createElement('div');
            likertScale.className = 'likert-scale';

            question.scala.forEach((value, index) => {
                const likertOption = document.createElement('div');
                likertOption.className = 'likert-option';

                const circle = document.createElement('div');
                circle.className = 'likert-circle';
                circle.textContent = value;

                const label = document.createElement('div');
                label.className = 'likert-label';
                label.textContent = question.labels[index];

                likertOption.appendChild(circle);
                likertOption.appendChild(label);

                likertOption.addEventListener('click', (e) => {
                    e.preventDefault();
                    document.querySelectorAll('.likert-option').forEach(opt => opt.classList.remove('selected'));
                    likertOption.classList.add('selected');
                    this.answers[question.id] = {type: 'likert', value: value};
                });

                if (this.answers[question.id]?.value === value) {
                    likertOption.classList.add('selected');
                }

                likertScale.appendChild(likertOption);
            });

            optionsContainer.appendChild(likertScale);
        }

        // Update navigation buttons
        document.getElementById('prevQuestion').disabled = this.currentQuestion === 0;
        document.getElementById('nextQuestion').textContent = 
            this.currentQuestion === this.questions.length - 1 ? 'Finisci Quiz 🏁' : 'Avanti ➡️';
    }

    nextQuestion() {
        if (this.currentQuestion < this.questions.length - 1) {
            this.currentQuestion++;
            this.displayQuestion();
        } else {
            this.finishQuiz();
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.displayQuestion();
        }
    }

    finishQuiz() {
        this.showLoadingScreen();
        
        setTimeout(() => {
            const results = this.calculateResults();
            this.displayResults(results);
            this.saveResults(results);
        }, 2000);
    }

    showLoadingScreen() {
        document.getElementById('loading').classList.add('active');
    }

    hideLoadingScreen() {
        document.getElementById('loading').classList.remove('active');
    }

    calculateResults() {
        const scores = {};
        
        // Initialize scores
        Object.keys(this.characters).forEach(character => {
            scores[character] = 0;
        });

        // Calculate scores based on answers
        Object.keys(this.answers).forEach(questionId => {
            const answer = this.answers[questionId];
            const question = this.questions.find(q => q.id === parseInt(questionId));
            
            if (question.tipo === 'multiple') {
                const selectedOption = question.opzioni[answer.value];
                Object.entries(selectedOption.punteggi).forEach(([character, points]) => {
                    scores[character] = (scores[character] || 0) + points;
                });
            } else if (question.tipo === 'checkbox') {
                if (answer.value && answer.value.length > 0) {
                    answer.value.forEach(optionIndex => {
                        const selectedOption = question.opzioni[optionIndex];
                        Object.entries(selectedOption.punteggi).forEach(([character, points]) => {
                            scores[character] = (scores[character] || 0) + points;
                        });
                    });
                }
            } else if (question.tipo === 'slider' || question.tipo === 'likert') {
                const dynamicScores = question.punteggi(answer.value);
                Object.entries(dynamicScores).forEach(([character, points]) => {
                    scores[character] = (scores[character] || 0) + points;
                });
            }
        });

        // Sort by score
        const sortedResults = Object.entries(scores)
            .sort(([,a], [,b]) => b - a)
            .map(([character, score]) => ({
                character: character,
                score: score,
                percentage: Math.round((score / Math.max(...Object.values(scores))) * 100)
            }));

        return {
            winner: sortedResults[0],
            runnerUp1: sortedResults[1],
            runnerUp2: sortedResults[2]
        };
    }

    displayResults(results) {
        this.hideLoadingScreen();
        this.showScreen('results');

        const winner = this.characters[results.winner.character];
        document.getElementById('winnerName').textContent = winner.nome;
        document.getElementById('winnerMatch').textContent = `${results.winner.percentage}% di match!`;
        document.getElementById('winnerExplanation').textContent = winner.spiegazione;

        if (results.runnerUp1) {
            const runner1 = this.characters[results.runnerUp1.character];
            document.getElementById('runner1Name').textContent = runner1.nome;
            document.getElementById('runner1Match').textContent = `${results.runnerUp1.percentage}%`;
        }

        if (results.runnerUp2) {
            const runner2 = this.characters[results.runnerUp2.character];
            document.getElementById('runner2Name').textContent = runner2.nome;
            document.getElementById('runner2Match').textContent = `${results.runnerUp2.percentage}%`;
        }

        document.getElementById('shareCharacter').textContent = winner.nome;
    }

    retakeQuiz() {
        this.startQuiz();
    }

    showAllCharacters() {
        this.showScreen('allCharacters');
    }

    populateAllCharacters() {
        const grid = document.getElementById('charactersGrid');
        grid.innerHTML = '';

        Object.entries(this.characters).forEach(([key, character]) => {
            const card = document.createElement('div');
            card.className = 'character-card';
            card.dataset.category = character.categoria.toLowerCase().replace(/ - /g, '-').replace(/ /g, '-');

            const categoryClass = character.categoria.includes('Eroi') ? 'eroi' : 
                                character.categoria.includes('Cattivi') ? 'cattivi' : 'secondari';
            const locationClass = character.categoria.includes('Topolinia') ? 'topolinia' : 'paperopoli';
            
            card.dataset.type = categoryClass;
            card.dataset.location = locationClass;

            card.innerHTML = `
                <h3>${character.nome}</h3>
                <div class="character-category">${character.categoria}</div>
                <p>${character.spiegazione}</p>
            `;

            grid.appendChild(card);
        });
    }

    filterCharacters(filter) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[data-filter="${filter}"]`).classList.add('active');

        const cards = document.querySelectorAll('.character-card');
        cards.forEach(card => {
            let show = false;
            
            if (filter === 'all') {
                show = true;
            } else if (filter === 'topolinia') {
                show = card.dataset.location === 'topolinia';
            } else if (filter === 'paperopoli') {
                show = card.dataset.location === 'paperopoli';
            } else if (filter === 'eroi') {
                show = card.dataset.type === 'eroi';
            } else if (filter === 'cattivi') {
                show = card.dataset.type === 'cattivi';
            }
            
            card.style.display = show ? 'block' : 'none';
        });
    }

    openShareModal() {
        document.getElementById('shareModal').classList.add('active');
    }

    closeShareModal() {
        document.getElementById('shareModal').classList.remove('active');
    }

    saveResults(results) {
        // In a real app, this would save to localStorage or a database
        console.log('Results saved:', results);
    }

    loadSavedResults() {
        // In a real app, this would load from localStorage
        console.log('Loading saved results...');
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing app...');
    new DisneyPersonalityMatcher();
});