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
        question: 'ANTES DE SALIR A CAMINAR CONVIENE ATARSE BIEN LOS CORDONES, ¿QUIÉN DE ESTOS CANTANTES COMPUSO "ZAPATILLAS"?',
        options: ['EL POLACO', 'CALLEJEROS'],
        correctIndex: 1
        },
        {
        question: 'ANTES QUE EMPIECE EL INVIERNO MUCHOS SACAN LA FRAZADA DE TIGRE, ¿EN QUÉ PROVINCIA ARGENTINA QUEDA EL PARTIDO DE TIGRE?',
        options: ['BUENOS AIRES', 'ENTRE RÍOS'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ENTRAR AL CINE SE COMPRA POCHOCLO DULCE O SALADO, ¿QUÉ ACTOR PROTAGONIZÓ "EL SECRETO DE SUS OJOS"?',
        options: ['RICARDO DARÍN', 'GUILLERMO FRANCELLA'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE NADA HAY QUE TOMAR UN BUEN MATE POR LA MAÑANA, ¿CUÁL DE ESTAS PROVINCIAS ES LA PRINCIPAL PRODUCTORA DE YERBA MATE?',
        options: ['MISIONES', 'CÓRDOBA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE CRUZAR LA CALLE HAY QUE MIRAR PARA LOS DOS LADOS, ¿DE QUÉ COLOR ES LA LUZ DEL SEMÁFORO QUE ESTÁ ARRIBA DE TODO?',
        options: ['ROJA', 'VERDE'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE TERMINE EL PARTIDO SUELE HABER TIEMPO ADICIONADO, ¿EN QUÉ AÑO GANÓ ARGENTINA SU TERCER MUNDIAL DE FÚTBOL?',
        options: ['2018', '2022'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE IRSE A DORMIR MUCHOS PONEN LA ALARMA DEL CELULAR, ¿CUÁNTOS MINUTOS TIENE UNA HORA Y MEDIA?',
        options: ['90 MINUTOS', '80 MINUTOS'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE CAIGA LA NOCHE SE ENCIENDEN LAS LUCES DE LA CIUDAD, ¿CÓMO SE LLAMA EL MONUMENTO MÁS FAMOSO DE LA AVENIDA 9 DE JULIO?',
        options: ['EL OBELISCO', 'LA TORRE MONUMENTAL'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PREPARAR UN ASADO HAY QUE PRENDER BIEN EL FUEGO, ¿QUÉ CORTE DE CARNE SE SACA DE LAS COSTILLAS DE LA VACA?',
        options: ['ASADO DE TIRA', 'PECETO'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE LLEGUE EL VERANO TODOS BUSCAN UNA BUENA PLAYA, ¿CUÁL DE ESTAS CIUDADES PERTENECE A LA COSTA ATLÁNTICA ARGENTINA?',
        options: ['VILLA CARLOS PAZ', 'MAR DEL PLATA'],
        correctIndex: 1
        },
        {
        question: 'ANTES DE SUBIR AL ESCENARIO LOS MÚSICOS AFINAN SUS INSTRUMENTOS, ¿CUÁNTAS CUERDAS TIENE UNA GUITARRA CRIOLLA TRADICIONAL?',
        options: ['6 CUERDAS', '4 CUERDAS'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE EMPIECE LA PELÍCULA SUELEN PASAR LOS AVANCES, ¿QUIÉN DIRIGIÓ "RELATOS SALVAJES"?',
        options: ['DAMIÁN SZIFRON', 'JUAN JOSÉ CAMPANELLA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE COCINAR FIDEOS HAY QUE HERVIR EL AGUA, ¿A QUÉ TEMPERATURA HIERVE EL AGUA A NIVEL DEL MAR?',
        options: ['100 °C', '85 °C'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE ENFRÍE EL CAFÉ CONVIENE DARLE UN SORBO, ¿DE QUÉ PAÍS ES ORIGINARIO EL GRANO DE CAFÉ ARÁBICA?',
        options: ['ETIOPÍA', 'BRASIL'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE VIAJAR EN SUBTE HAY QUE CARGAR LA TARJETA SUBE, ¿CUÁL ES LA LÍNEA DE SUBTE MÁS ANTIGUA DE BUENOS AIRES?',
        options: ['LÍNEA A', 'LÍNEA D'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SUENE EL TIMBRE DEL RECREO LOS CHICOS GUARDAN LOS ÚTILES, ¿CUÁNTOS DÍAS TIENE UN AÑO BISIESTO?',
        options: ['366 DÍAS', '365 DÍAS'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ARRANCA EL PROGRAMA TODOS SE ACOMODAN EN LA MESA, ¿QUIÉN CONDUCE "ANTES QUE NADIE" EN LUZU TV?',
        options: ['NICO OCCHIATO', 'DIEGO LEUCO'],
        correctIndex: 1
        },
        {
        question: 'ANTES QUE SALGA EL SOL MUCHOS YA ESTÁN DESPIERTOS, ¿POR QUÉ PUNTO CARDINAL SALE EL SOL?',
        options: ['ESTE', 'OESTE'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ABRIR UN FRASCO DURO ALGUNOS LE DAN UN GOLPECITO EN LA TAPA, ¿QUÉ METAL COMPONE PRINCIPALMENTE EL ACERO?',
        options: ['HIERRO', 'COBRE'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE TERMINE EL AÑO SE FESTEJA NAVIDAD EN DICIEMBRE, ¿QUÉ ESTACIÓN DEL AÑO COMIENZA EN ARGENTINA EL 21 DE DICIEMBRE?',
        options: ['VERANO', 'PRIMAVERA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PEDIR EMPANADAS HAY QUE ELEGIR LOS GUSTOS, ¿DE QUÉ PROVINCIA ES TÍPICA LA EMPANADA CON PAPA, COMINO Y PIMENTÓN?',
        options: ['SALTA', 'SANTA FE'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE CORTE LA LUZ MUCHOS BUSCAN UNA LINTERNA, ¿QUIÉN PATENTÓ LA LÁMPARA INCANDESCENTE COMERCIAL?',
        options: ['THOMAS EDISON', 'NIKOLA TESLA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE SALIR DE VACACIONES SE REVISA EL AUTO, ¿CUÁNTAS RUEDAS TIENE UN TRICICLO?',
        options: ['3 RUEDAS', '2 RUEDAS'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE EMPIECE EL PARTIDO SE CANTA EL HIMNO NACIONAL, ¿QUIÉN COMPUSO LA MÚSICA DEL HIMNO NACIONAL ARGENTINO?',
        options: ['BLAS PARERA', 'VICENTE LÓPEZ Y PLANES'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE CORTAR UNA CEBOLLA CONVIENE AFILAR EL CUCHILLO, ¿QUÉ VITAMINA ABUNDA EN LA NARANJA Y EL LIMÓN?',
        options: ['VITAMINA C', 'VITAMINA D'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE LLEGUE EL DELIVERY MUCHOS MIRAN EL MAPA EN EL CELULAR, ¿CUÁL ES EL OCÉANO MÁS GRANDE DEL PLANETA?',
        options: ['OCÉANO PACÍFICO', 'OCÉANO ATLÁNTICO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ENTRAR A LA CANCHA LOS JUGADORES HACEN EL CALENTAMIENTO, ¿CUÁNTOS JUGADORES POR EQUIPO HAY EN UN PARTIDO DE FÚTBOL 11?',
        options: ['11 JUGADORES', '10 JUGADORES'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE TERMINE LA BATERÍA DEL TELÉFONO SE BUSCA EL CARGADOR, ¿QUÉ ANIMAL APARECE EN EL LOGO DE APPLE?',
        options: ['NINGUNO, ES UNA MANZANA', 'UN PINGÜINO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE SERVIR EL POSTRE SE GUARDA EL HELADO EN EL FREEZER, ¿CUÁL ES EL SABOR DE HELADO MÁS PEDIDO EN ARGENTINA SEGÚN AFADHYA?',
        options: ['DULCE DE LECHE GRANIZADO', 'MENTA GRANIZADA'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE EMPIECE EL RECITAL SE PRUEBA EL SONIDO, ¿DE QUÉ BANDA ARGENTINA FUE CANTANTE GUSTAVO CERATI?',
        options: ['SODA STEREO', 'PATRICIO REY Y SUS REDONDITOS DE RICOTA'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE SACAR UNA FOTO TODOS DICEN "WHISKY", ¿QUÉ PAÍS ES FAMOSO POR EL WHISKY ESCOCÉS?',
        options: ['ESCOCIA', 'IRLANDA'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE LLEGUE EL DOMINGO MUCHOS PLANEAN COMER PASTAS, ¿QUÉ INGREDIENTE PRINCIPAL LLEVAN LOS ÑOQUIS TRADICIONALES?',
        options: ['PAPA', 'ARROZ'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE TOMAR UN AVIÓN HAY QUE PASAR POR MIGRACIONES, ¿CÓMO SE LLAMA EL AEROPUERTO INTERNACIONAL DE EZEIZA?',
        options: ['MINISTRO PISTARINI', 'JORGE NEWBERY'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE HAGA TARDE CONVIENE MIRAR EL RELOJ, ¿CUÁNTOS SEGUNDOS HAY EN UN MINUTO?',
        options: ['60 SEGUNDOS', '100 SEGUNDOS'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE LEER UN LIBRO MUCHOS MIRAN LA CONTRATAPA, ¿QUIÉN ESCRIBIÓ "EL ALEPH"?',
        options: ['JORGE LUIS BORGES', 'JULIO CORTÁZAR'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE EMPIECE LA LLUVIA SE CIERRAN LAS VENTANAS, ¿CÓMO SE LLAMA EL INSTRUMENTO QUE MIDE LA CANTIDAD DE LLUVIA CAÍDA?',
        options: ['PLUVIÓMETRO', 'TERMÓMETRO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE PINTAR UNA PARED HAY QUE LIJARLA BIEN, ¿QUÉ COLOR SE OBTIENE AL MEZCLAR AZUL Y AMARILLO?',
        options: ['VERDE', 'VIOLETA'],
        correctIndex: 0
        },
        {
        question: 'ANTES QUE SE TERMINE EL DÍA MUCHOS TOMAN UN TÉ, ¿QUÉ INFUSIÓN SE TOMA TRADICIONALMENTE EN CALABAZA Y BOMBILLA?',
        options: ['MATE', 'TÉ ROJO'],
        correctIndex: 0
        },
        {
        question: 'ANTES DE ARMAR LA VALIJA SE REVISA EL PRONÓSTICO DEL CLIMA, ¿CUÁL ES LA CAPITAL DE LA PROVINCIA DE CÓRDOBA?',
        options: ['CÓRDOBA', 'RÍO CUARTO'],
        correctIndex: 0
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