document.addEventListener('DOMContentLoaded', () => {
    const QUESTIONS_PER_PLAYER = 10;
    const TURN_DURATION_SECONDS = 25;
    const RING_CIRCUMFERENCE = 339.292; // 2 * PI * 54

    // Banco de preguntas con introducción engañosa ("Antes de..." / "Antes que...")
    const QUESTION_BANK = [
        {
        question: 'ANTES DE DESPEGAR HAY QUE PONER EL CELULAR EN MODO AVIÓN, ¿CUÁL DE LOS SIGUIENTES PERIODISTAS ES PILOTO DE AVIÓN?',
        options: ['RODOLFO BARILI', 'ANTONIO LAJE'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE QUE DIEGO FUERA PERSONAJE DE LA REVISTA GENTE LO FUE LA PANTERA ROSA, SEGUN EL HIT DE EL POCHO LA PANTERA ¿EL HIJO DE QUIEN SE PORTABA MAL?',
        options: ['EL HIJO DE CUCA', 'EL HIJO DE CHOLA'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE DEL VIERNES 4 DE DICIEMBRE DEL 2026 YOYI TODAVIA VA A TENER 32 AÑOS, ¿CUAL DE ESTAS CANCIONES SE ESTRENO EL MISMO ANO DE SU NACIMIENTO (ES DECIR 1993)?',
        options: ['LA GUITARRA - LOS AUTENTICOS DECADENTES', 'SIN DOCUMENTO - LOS RODRIGUEZ'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE SACAR UNA FOTO GRUPAL EL FOTOGRAFO SUELE DECIR "WHISKY", ¿DE QUE MADERA SUELEN SER LAS BARRICAS DONDE SE AÑEJA EL WHISKY?',
        options: ['ROBLE', 'CEDRO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE QUE LLEGUE PAPA NOEL HAY QUE ESCRIBIRLE UNA CARTA, ¿A QUE SE LE DICE "CARTA MAGNA"?',
        options: ['UNA CARTA QUE NADIE FIRMA', 'LA CONSTITUCION NACIONAL'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE USAR ZAPATILLAS LOS BEBES USAN ESCRAPINES, ¿QUE EDAD TIENE EL ACTOR NICOLAS SCARPINO?',
        options: ['MAS DE 50', 'MENOS DE 50'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE BRINDAR SE LLENAN LAS COPAS CON CHAMPAGNE, ¿QUIEN ESCRIBIO TEATRAL "EL CHAMPAN LAS PONE MIMOSAS"?',
        options: ['HUGO SOFOVICH', 'GERARDO SOFOVICH'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE QUE SE USARA EL ARBOL COMO SIMBOLO NAVIDEÑO YA SE USABA EL PESEBRE, ¿A QUE SE LE LLAMA PESEBRE?',
        options: ['AL LUGAR DONDE COMEN LOS ANIMALES', 'AL FARDO DE PAJA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE TENER CELULARES LA GENTE LLAMABA A LOS TELEFONOS FIJOS DE LAS CASAS, ¿CUAL DE ESTAS PERSONAS FUE EL ULTIMO EN QUEDAR FIJO EN LUZU?',
        options: ['LIZARDO PONCE', 'TEO PODOLSKY'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE INGRESAR A LOS JUEGOS DE LOS PARQUES DE DIVERSIONES TENES QUE PASAR LA ALTURA MINIMA REQUERIDA POR CUESTIONES DE SEGUIRDAD, ¿CUANTO MIDE LA PERSONA MAS BAJA DEL MUNDO SEGUN EL LIBRO GUINNESS?',
        options: ['MAS DE 60CM', 'MENOS DE 60'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE SALIR AL BOLICHE HAY QUE HACER LA PREVIA , ¿EN QUE CANAL SE TRANSMITIA "LA PREVIA DEL SHOW"?',
        options: ['MAGAZINE', 'NET TV'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PREPARARTE UN FERNET HAY QUE PONER EL HIELO, ¿COMO SE LLAMA EL TIGRE DE LA PELICULA DE "LA ERA DEL HIELO"?',
        options: ['LEO', 'DIEGO'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE LAS CHAPEAUX EXISTIERON LAS BANDANA, ¿QUE SIGNIFICA "CHAPEAUX" EN ESPAÑOL?',
        options: ['SOMBRERO', 'APLUASO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE LAVAR LA ROPA HAY QUE SEPARARLA POR COLORES, SEGUN EL CIRCULO CROMATICO ¿CUAL ES EL COLOR COMPLEMENTARIO DEL ROJO?',
        options: ['VERDE', 'AMARILLO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PASAR LA SAL A OTRO HAY QUE APOLLARLA (LA SAL) EN LA MESA PARA NO PELEARSE, SEGUN LA CANCION SAL DE AHI CHIVITA CHIVITA ¿A QUE ANIMAL HAY QUE SACAR PRIMERO PARA QUE PUEDA SALIR LA CHIVA?',
        options: ['EL LOBO', 'EL LEON'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PEDIR LAS VACACIONES HAY QUE PEDIRLE AUTORIZACION A RECURSOS HUMANOS, ¿HASTA QUE EDAD UN NIÑO ADOLESCENTE NECESITA AUTORIZACION DE SUS PADRES PARA SALIR DEL PAIS SI VIAJAN SOLOS, CON UN SOLO PROGENITOR O UN TERCERO?',
        options: ['HASTA LOS 16', 'HASTA LOS 18'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE CORRER UNA CARRERA SI NO SOS QUETO SE RECOMIENDA COMER CARBOHIDRATOS, SI QUIERO HACER UNA PIZZA CASERA ¿SE RECOMIENDA QUE LA HAGAS CON QUE HARINA?',
        options: ['0000', '000'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE IR A HACER LAS COMPRAS HAY QUE ACORDARSE DE LLEVAR BOLSAS, ¿DE QUE BANDA ES LA CANCION "DEVOLVE LA BOLSA"?',
        options: ['BERSUIT', 'KAPANGA'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE LA SUBE PAGABAMOS EL COLECTIVO CON MONEDAS, SEGUN LAS SIGLAS DEL COLECTIVO LGBTQI+ ¿A QUE SE REFIERE LA LETRA Q?',
        options: ['QUEER', 'QUEEN'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE BAJARNOS DEL TAXI TNEMOS QUE CHECKEAR QUE NO NOS OLVIDAMOS NADA, SEGUN LA CANCION DE OSMANI GARCIA, SENSATO Y DAYAMI "LA MUSA" ¿LA CONOCIO EN UN TAXI CAMINO A DONDE?',
        options: ['AL BAR', 'AL CLUB'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE HACER LENTEJAS LAS DEJAMOS EN REMOJO, ¿CUAL ES LA VELOCIDAD MINIMA EN AUTOPISTA?',
        options: ['50KM/H', '60KM/H'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE QUE NADIE DICE NADA SALGA DE MIAMI AQN SALIO DESDE BUENOS AIRES, ¿COMO SE LLAMABA EL REALITY DE RICARDO FORT?',
        options: ['REALITY FORT', 'BASTA CHICOS'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE LLENAR EL ALBUM DE FIGURITAS CAMBIAMOS FIGUS CON NUESTROS AMIGOS CON "NOLA" Y "LATE", ¿CUANTOS SHOTS DE CAFE TIENE UN FLAT WHITE?',
        options: ['1', '2'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE COMPRAR UNA CAMA NUEVA HAY QUE SABER LAS MEDIDAS DEL CUARTO, ¿CUANTO MIDE EL OBELISCO?',
        options: ['MAS DE 70 METROS', 'MENOS DE 70 METROS'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE CRUZAR LA CALLE HAY QUE MIRAR A LOS LADOS, ¿CUAL FUE LA PRIMERA AVENIDA DE BUENOS AIRES?',
        options: ['AV DE MAYO', 'AV 9 DE JULIO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE IRNOS A DORMIR PONEMOS EL DESPERTADOR PARA NO QUEDARNOS DORMIDOS, ¿DE QUE BANDA ES LA CANCION "WAKE ME UP WHEN SEPTEMBER ENDS"?',
        options: ['GREEN DAY', 'GUNS N ROSES'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE QUE EXISTIERA LA PLANCHITA NUESTRAS ABUELAS LA TOCA PARA ALISARSE EL PELO, ¿LA RAE INCORPORO PELOTUDO ANTES O DESPUES QUE BOLUDO?',
        options: ['ANTES', 'DESPUES'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE QUE EXISTIERA MARGARITA EXISTIA FLORICIENTA, ¿QUE BEBIDA ALCOHOLICA SE UTILIZA PARA PREPARAR EL TRAGO "MARGARITA"?',
        options: ['TEQUILA', 'VODKA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PREPARAR UNA HAMBURGUESA HAY QUE PICAR LA CARNE, ¿CUAL DE ESATS FAMOSAS NO ES CARNIVORA?',
        options: ['NACHA GUEVARA', 'LUCIA GALAN'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE CANTE EL GALLO ES DE NOCHE, SI LA GALLINA ES LA NOVIA DEL GALLO ¿COMO SE LLAMA LA NOVIA DEL POLLO ALVAREZ?',
        options: ['ESTEFANIA', 'STEFANIA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PONER LA BEBIDA COLA SE PONE EL HIELO Y EL FERNET, ADEMAS DE VILMA PALMA, VAMPIROS Y LOS CALIGARIS ¿CUAL DE ESTOS ARTISTAS TIENE UNA CANCION QUE NOMBRA AL FERNET EN SU TITULO?',
        options: ['PAULO LONDRA', 'RUSHER KING'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE LAS 12 DE LA NOCHE CENICIENTA TUVO QUE IRSE DEL PALACIO PARA QUE NO SE DIERAN CUENTA QUE SE ROMPIO EL HECHIZO, ¿CUANTO CALZA EL PIE MAS GRANDE DEL MUNDO?',
        options: ['ENTRE 50 Y 60', 'ENTRE 60 Y 70'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE QUE LA PELOTA ENTRE AL ARCO NADIE DEBERIA CANTAR GOL, ¿COMO SE LE DICE POPULARMENTE AL ARQUERO DE FOOTBAL EN ESPAÑA?',
        options: ['PORTERO', 'GUARDAMETA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ABRIL VIENE MARZO Y LOS QUE NACEN LOS PRIMEROS DIAS DE MARZO SON DE PISCIS COMO JUSTIN, ADEMAS DE EL ¿QUE OTRO FAMOSO ES DE ESE SIGNO?',
        options: ['FABIANA CANTILO', 'TINI STOESSEL'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE SACAR UNA FOTO HAY QUE ENCUADRAR LA IMAGEN, ¿DE QUE CUADRO ES GASTON SOFRITI?',
        options: ['INDEPENDIENTE', 'SAN LORENZO'],
        correctIndex: 1
        }
    ];

    const views = {
        intro: document.getElementById('viewIntro'),
        play: document.getElementById('viewPlay'),
        results: document.getElementById('viewResults')
    };

    const playerCountButtons = document.querySelectorAll('.player-count-btn');
    const currentPlayerLabel = document.getElementById('currentPlayerLabel');
    const questionNumberLabel = document.getElementById('questionNumberLabel');
    const currentScoreLabel = document.getElementById('currentScoreLabel');
    const timerProgress = document.getElementById('timerProgress');
    const questionText = document.getElementById('questionText');
    const optionButtons = [
        document.getElementById('optionBtn0'),
        document.getElementById('optionBtn1')
    ];
    const feedbackLabels = [
        document.getElementById('feedbackLeft'),
        document.getElementById('feedbackRight')
    ];
    const resultsChart = document.getElementById('resultsChart');
    const btnRestart = document.getElementById('btnRestart');

    const state = {
        numPlayers: 1,
        scores: [],
        currentRound: 0,
        currentPlayerIndex: 0,
        matchQuestions: [],
        timerId: null,
        advanceTimeoutId: null,
        timeLeft: TURN_DURATION_SECONDS,
        isLocked: false
    };

    function showView(viewName) {
        Object.values(views).forEach((section) => section.classList.remove('is-active'));
        views[viewName].classList.add('is-active');
    }

    function shuffleArray(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    function clearTimers() {
        if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
        }
        if (state.advanceTimeoutId) {
        clearTimeout(state.advanceTimeoutId);
        state.advanceTimeoutId = null;
        }
    }

    function updateTimerRing() {
        const fraction = Math.max(0, state.timeLeft / TURN_DURATION_SECONDS);
        const offset = RING_CIRCUMFERENCE * (1 - fraction);
        timerProgress.style.strokeDashoffset = offset.toFixed(2);

        if (state.timeLeft <= 7) {
        timerProgress.classList.add('is-warning');
        } else {
        timerProgress.classList.remove('is-warning');
        }
    }

    function startMatch(numPlayers) {
        clearTimers();
        state.numPlayers = numPlayers;
        state.scores = Array(numPlayers).fill(0);
        state.currentRound = 0;
        state.currentPlayerIndex = 0;

        const totalNeeded = numPlayers * QUESTIONS_PER_PLAYER;
        const pool = [];
        while (pool.length < totalNeeded) {
        pool.push(...shuffleArray(QUESTION_BANK));
        }
        state.matchQuestions = pool.slice(0, totalNeeded);

        showView('play');
        loadCurrentTurn();
    }

    function loadCurrentTurn() {
        clearTimers();
        state.isLocked = false;
        state.timeLeft = TURN_DURATION_SECONDS;

        const questionIndex = state.currentRound * state.numPlayers + state.currentPlayerIndex;
        const currentQ = state.matchQuestions[questionIndex];

        currentPlayerLabel.textContent = `JUGADOR ${state.currentPlayerIndex + 1}`;
        questionNumberLabel.textContent = `${state.currentRound + 1}`;
        currentScoreLabel.textContent = `PUNTOS: ${state.scores[state.currentPlayerIndex]}`;
        questionText.textContent = currentQ.question;

        optionButtons.forEach((btn, idx) => {
        btn.textContent = currentQ.options[idx];
        btn.disabled = false;
        btn.classList.remove('is-correct', 'is-wrong');
        feedbackLabels[idx].textContent = '';
        feedbackLabels[idx].classList.remove('is-correct', 'is-wrong');
        });

        updateTimerRing();
        state.timerId = setInterval(() => {
        state.timeLeft -= 0.25;
        updateTimerRing();

        if (state.timeLeft <= 0) {
            handleTimeout();
        }
        }, 250);
    }

    function handleTimeout() {
        if (state.isLocked) return;
        state.isLocked = true;
        clearTimers();

        const questionIndex = state.currentRound * state.numPlayers + state.currentPlayerIndex;
        const currentQ = state.matchQuestions[questionIndex];

        state.scores[state.currentPlayerIndex] -= 50;
        currentScoreLabel.textContent = `PUNTOS: ${state.scores[state.currentPlayerIndex]}`;

        optionButtons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === currentQ.correctIndex) {
            btn.classList.add('is-correct');
            feedbackLabels[idx].textContent = 'TIEMPO! ERA ESTA';
            feedbackLabels[idx].classList.add('is-wrong');
        }
        });

        state.advanceTimeoutId = setTimeout(advanceTurn, 1500);
    }

    function handleOptionClick(selectedIndex) {
        if (state.isLocked) return;
        state.isLocked = true;
        clearTimers();

        const questionIndex = state.currentRound * state.numPlayers + state.currentPlayerIndex;
        const currentQ = state.matchQuestions[questionIndex];
        const isCorrect = selectedIndex === currentQ.correctIndex;

        optionButtons.forEach((btn) => {
        btn.disabled = true;
        });

        if (isCorrect) {
        state.scores[state.currentPlayerIndex] += 100;
        optionButtons[selectedIndex].classList.add('is-correct');
        feedbackLabels[selectedIndex].textContent = 'CORRECTO!';
        feedbackLabels[selectedIndex].classList.add('is-correct');
        } else {
        state.scores[state.currentPlayerIndex] -= 100;
        optionButtons[selectedIndex].classList.add('is-wrong');
        feedbackLabels[selectedIndex].textContent = 'INCORRECTO :(';
        feedbackLabels[selectedIndex].classList.add('is-wrong');
        }

        currentScoreLabel.textContent = `PUNTOS: ${state.scores[state.currentPlayerIndex]}`;
        state.advanceTimeoutId = setTimeout(advanceTurn, 1350);
    }

    function advanceTurn() {
        if (state.currentPlayerIndex < state.numPlayers - 1) {
        state.currentPlayerIndex += 1;
        loadCurrentTurn();
        return;
        }

        if (state.currentRound < QUESTIONS_PER_PLAYER - 1) {
        state.currentRound += 1;
        state.currentPlayerIndex = 0;
        loadCurrentTurn();
        return;
        }

        renderResults();
        showView('results');
    }

    function renderResults() {
        resultsChart.innerHTML = '';

        const maxScore = Math.max(...state.scores);
        const minScore = Math.min(...state.scores);
        const span = Math.max(100, maxScore - Math.min(0, minScore));

        state.scores.forEach((score, idx) => {
        const col = document.createElement('div');
        col.className = 'bar-column';
        if (score === maxScore && maxScore > 0) {
            col.classList.add('is-leader');
        }

        const scoreEl = document.createElement('div');
        scoreEl.className = 'bar-score';
        scoreEl.textContent = `${score}`;

        const barEl = document.createElement('div');
        barEl.className = 'bar-fill';

        const normalized = Math.max(0, score - Math.min(0, minScore));
        const targetHeight = Math.round(22 + (normalized / span) * 168);

        const playerEl = document.createElement('div');
        playerEl.className = 'bar-player';
        playerEl.textContent = `JUGADOR ${idx + 1}`;

        col.appendChild(scoreEl);
        col.appendChild(barEl);
        col.appendChild(playerEl);
        resultsChart.appendChild(col);

        requestAnimationFrame(() => {
            barEl.style.height = `${targetHeight}px`;
        });
        });
    }

    playerCountButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
        const count = Number(btn.dataset.players);
        startMatch(count);
        });
    });

    optionButtons.forEach((btn, idx) => {
        btn.addEventListener('click', () => handleOptionClick(idx));
    });

    btnRestart.addEventListener('click', () => {
        clearTimers();
        showView('intro');
    });
});
