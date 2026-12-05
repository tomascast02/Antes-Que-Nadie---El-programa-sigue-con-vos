document.addEventListener('DOMContentLoaded', () => {
    const TURN_DURATION_SECONDS = 25;
    const QUESTIONS_PER_PLAYER = 10;
    const POINTS_CORRECT = 100;
    const POINTS_INCORRECT = -100;
    const POINTS_TIMEOUT = -50;
    const NEXT_TURN_DELAY_MS = 1500;

    // Banco de preguntas de ejemplo (podés cargarle hasta 120+ preguntas siguiendo esta estructura)
    const QUESTION_BANK = [
        {
        prompt: 'EL PANCHUQUE ES UNA ESPECIALIDAD CALLEJERA TUCUMANA QUE CONSISTE EN UNA SALCHICHA BAÑADA EN MASA DE PANQUEQUE COCIDA EN UNA MÁQUINA ESPECIAL CUBIERTA EN SALSAS. ¿CÓMO ES EL NOMBRE ORIGINAL DE LOS PERROS SALCHICHAS?',
        options: ['YORKSHIRE', 'DACHSHUND'],
        correctIndex: 1
        },
        {
        prompt: 'EL SANGUCHE DE MILANESA TUCUMANO ES CONSIDERADO EL MEJOR DEL MUNDO POR PROPIOS Y EXTRAÑOS. ¿QUIÉN FUE EL TENISTA QUE SE ENCONTRÓ EN PRIMER LUGAR EN EL RANKING ATP DE MAYO 2026?',
        options: ['SINNER', 'DJOKOVIC'],
        correctIndex: 0
        },
        {
        prompt: 'LA CASA HISTÓRICA DE TUCUMÁN ES DONDE SE PROCLAMÓ LA INDEPENDENCIA DE ARGENTINA. ¿QUÉ EDAD DEBE TENER UN MENOR PARA EMANCIPARSE (TENER INDEPENDENCIA DE LOS PADRES) MEDIANTE UN TRÁMITE ANTE UN ESCRIBANO?',
        options: ['14 AÑOS', '16 AÑOS'],
        correctIndex: 1
        },
        {
        prompt: 'LAS EMPANADAS TUCUMANAS SON FAMOSAS POR JUGOSIDAD Y POR NO LLEVAN PAPAS NI ACEITUNAS. ¿QUÉ ACTOR POPULARIZÓ LA FRASE “TRES EMPANADAS PARA DOS PERSONAS?',
        options: ['LUIS BRANDONI', 'JUAN MANUEL TENUTA'],
        correctIndex: 0
        },
        {
        prompt: 'MERCEDES SOSA NOS ENSEÑÓ ENTRE TANTAS COSAS QUE CAMBIA TODO CAMBIA. ¿CADA CUÁNTO SE RECOMIENDA CAMBIAR EL CEPILLO DE DIENTES?',
        options: ['ENTRE 3 Y 4 MESES', 'ENTRE 5 Y 6 MESES'],
        correctIndex: 0
        },
        {
        prompt: 'PALITO ORTEGA FUE GOBERNADOR DE TUCUMÁN. ¿EN QUÉ PROVINCIA NACIÓ ARIEL “EL BURRITO” ORTEGA?',
        options: ['LA RIOJA', 'JUJUY'],
        correctIndex: 1
        },
        {
        prompt: 'DIEGO LEUCO ES EL CONDUCTOR DEL PROGRAMA EMBLEMA DE LOS DOMINGOS DEL CANAL DE LA FAMILIA, PERO SI HABLAMOS DE LAS MEJORES PEÑAS TENEMOS QUE HABLAR DE LAS TUCUMANAS. ¿A QUÉ EMBUTIDO LE CANTABA MONI ARGENTO EN CASADOS CON HIJOS?',
        options: ['A LA PALETA', 'A LA MORTADELA'],
        correctIndex: 1
        },
        {
        prompt: 'TAFI DEL VALLE ES UNA VISITA OBLIGATORIA CUANDO VAS DE VIAJE A TUCUMÁN. ¿DE DONDE ES ORIGINARIO EL TOFU?',
        options: ['DE TURQUÍA', 'DE CHINA'],
        correctIndex: 0
        },
        {
        prompt: '¿CUÁL ES EL METAL LÍQUIDO A TEMPERATURA AMBIENTE?',
        options: ['MERCURIO', 'COBRE'],
        correctIndex: 0
        },
        {
        prompt: '¿QUÉ DEPORTE SE JUEGA EN WIMBLEDON?',
        options: ['TENIS', 'GOLF'],
        correctIndex: 0
        },
        {
        prompt: '¿CUÁL ES LA CAPITAL DE CANADÁ?',
        options: ['TORONTO', 'OTTAWA'],
        correctIndex: 1
        },
        {
        prompt: 'GLADIS LA BOMBA TUCUMANA ES UNA DE LAS ARTISTA DE LA CUMBIA MÁS FAMOSAS DE NUESTRO PAÍS. QUIÉN FUE EL PRESIDENTE DE ESTADOS UNIDOS QUE TOMÓ LA DECISIÓN DE AUTORIZAR EL LANZAMIENTO DE LAS BOMBAS ATÓMICAS SOBRE HIROSHIMA Y NAGASAKI DURANTE LA SEGUNDA GUERRA MUNDIAL?',
        options: ['HARRY TRUMAN', 'JOHN FITZGERALD KENNEDY'],
        correctIndex: 0
        },
        {
        prompt: 'LA LUNA ES EL ÚNICO SATÉLITE NATURAL DE LA TIERRA Y SEGÚN ATAHUALPA YUPANQUI ES TUCUMANA. ¿CUÁL ES EL NOMBRE DE PILA DE EVITTA LUNA?',
        options: ['EVANGELINA', 'EVA'],
        correctIndex: 0
        },
        {
        prompt: 'TUCUMÁN ES LA PROVINCIA MÁS CHIQUITA DE ARGENTINA EN CUANTO A SUPERFICIE. ¿DE QUÉ ORIGEN ES LA BANDA ABBA?',
        options: ['SUECA', 'AUSTRALIANA'],
        correctIndex: 0
        },
        {
        prompt: 'MENDOZA ES UNA LOCALIDAD RECONOCIDA POR SU PRODUCCIÓN DE VINO COMO EL BABA. ¿CUÁL FUE EL ÚLTIMO PAPA QUE VINO A ARGENTINA?',
        options: ['JUAN PABLO II', 'EL PAPA FRANCISCO'],
        correctIndex: 0
        },
        {
        prompt: 'UN ARTISTA ORIUNDO DE MENDOZA ES ACTOR MIKE AMIGORENA Y OTRO MIKE FAMOSO EN EL MUNDO DEL ESPECTÁCULO ES MIKE WASOWSKI. ¿QUÉ RECURSO PROVENIENTE DE LOS NIÑOS DABA MÁS ENERGÍA?',
        options: ['LOS GRITOS', 'LAS RISAS'],
        correctIndex: 1
        },
        {
        prompt: 'SI HABLAMOS DE BUENOS ACEITES HABLAMOS DE MENDOZA, Y SI HABLAMOS DEL PROGRAMA ACEITADO ESTAMOS HABLANDO DE AQN. ¿EN QUÉ AÑO SE CORTÓ LA LUZ EN EL ESTUDIO DE LUZU Y TUVIERON QUE RESOLVER ARMANDO UN SET CASERO CON PLANTAS?',
        options: ['2024', '2025'],
        correctIndex: 1
        },
        {
        prompt: 'UNA VISITA HISTÓRICA DEL TRINCHE EN MENDOZA ES EL CERRO DONDE SE HACE PARAPENTE Y DONDE NACIÓ EL FAMOSO “ARCADAS HAS TENIDO?”. ¿EL RELATO DEL ARCA DE NOÉ ESTÁ EN QUÉ TESTAMENTO?',
        options: ['ANTIGUO', 'NUEVO'],
        correctIndex: 0
        },
        {
        prompt: 'NADIE SABE PORQUE PERO LAS PORTEÑAS SE VAN A MENDOZA SUELEN VESTIRSE CON UN LOOK QUE MEZCLA A JULIANA AWADA CON JESSIE LA VAQUERITA. ¿DÓNDE CONVOCÓ NAIARA AWADA A SUS FANS?',
        options: ['EN EL OBELISCO', 'EN EL PLANETARIO'],
        correctIndex: 1
        },
        {
        prompt: 'EN PLENO CORAZÓN DE LA CORDILLERA DE LOS ANDES SE ENCUENTRA UNO DE LOS MEJORES LUGARES PARA IR A ESQUIAR, LAS LEÑAS. ¿CUÁL ES EL ESTAMPADO USUALMENTE ASOCIADO A LAS CAMISAS LEÑADORAS?',
        options: ['A CUADROS', 'LUNARES'],
        correctIndex: 0
        },
        {
        prompt: 'CUANDO PASAS EL TÚNEL EL CACHEUTA EN POTRERILLOS TENES UNA VISTA ESPECTACULAR. ¿QUE NARCO FAMOSO HIZO UN TÚNEL PARA ESCAPAR DE LA CÁRCEL Y QUEDÓ CAPTADO EN LA CÁMARA DE LA CELDA?',
        options: ['PABLO ESCOBAR', 'EL CHAPO GUZMÁN'],
        correctIndex: 1
        },
        {
        prompt: 'EL VINO QUE IDENTIFICA A LOS ARGENTINOS ES EL MALBEC. ¿QUÉ TRAPERO ARGENTINO TIENE UNA CANCIÓN QUE SE LLAMA MALBEC?',
        options: ['TRUENO', 'DUKI'],
        correctIndex: 1
        },
        {
        prompt: 'LAS MONTAÑAS FORMAN PARTE DE UNA DE LAS CIUDADES DE MENDOZA. QUÉ ACTOR PROTAGONIZÓ EL PAPEL DE TONY MONTANA EN LA FAMOSÍSIMA PELÍCULA SCARFACE?',
        options: ['AL PACINO', 'ROBERT DE NIRO'],
        correctIndex: 0
        },
        {
        prompt: 'EL PASO DE USPAYATA EN MENDOZA FUE FUNDAMENTAL PARA EL CRUCE DE LOS ANDES DEL GENERAL SAN MARTÍN, QUE ESTABA CASADO CON REMEDIOS DE ESCALADA. ¿QUÉ REMEDIO CASERO SE RECOMIENDA USAR PARA EL DOLOR DE GARGANTA?',
        options: ['MIEL', 'MANZANILLA'],
        correctIndex: 0
        },
        {
        prompt: 'ENZO PÉREZ ES UN JUGADOR MENDOCINO RECONOCIDO POR HABERSE PUESTO LOS GUANTES PARA DEFENDER EL ARCO DE RIVER EN UN PARTIDO EN LA PANDEMIA. SEGÚN EL RENAPER, ¿QUÉ APELLIDO ES MÁS FRECUENTE EN ARGENTINA?',
        options: ['PÉREZ', 'GÓMEZ'],
        correctIndex: 1
        },
        {
        prompt: 'EN EL 2025 LA UNESCO, DECLARO PATRIMONIO CULTURAL Y MATERIAL DE LA HUMANIDAD, AL CUARTETO CORDOBÉS. OTRO CUARTETO FAMOSO QUE NOSOTROS CREEMOS QUE FORMA PARTE DEL PATRIMONIO DEL PAÍS ES EL DE LOS SIMULADORES. ¿CÓMO SE LLAMA EL PERSONAJE INTERPRETADO POR MARTÍN SEFFELD?',
        options: ['EMILIANO RAVENA', 'GABRIEL MEDINA'],
        correctIndex: 1
        },
        {
        prompt: 'EN CÓRDOBA SE ENCUENTRA EL CERRO URITORCO, FAMOSO POR SUS TREKINGS PERO TAMBIÉN POR SUS AVISTAMIENTOS DE OVNIS. ¿CÓMO SE LLAMA LA BASE MILITAR DE ESTADOS UNIDOS VINCULADA A TEORÍAS EXTRATERRESTRES?',
        options: ['ÁREA 51', 'ÁREA 64'],
        correctIndex: 0
        },
        {
        prompt: 'EL FERNET CON COCA COLA ES UNA BEBIDA EMBLEMÁTICA Y CULTURALMENTE TÍPICA DE CÓRDOBA SEGÚN EL DICHO POPULAR. ¿QUÉ ANIMAL SE DEFIENDE CON LA COLA?',
        options: ['EL ZORRINO', 'EL COCODRILO'],
        correctIndex: 1
        },
        {
        prompt: '“CUCÚ” ES LA ONOMATOPEYA DEL CANTO DEL CUCÚ O EL SONIDO DE UN RELOJ. ¿CUÁNTO MIDE EL CUCÚ DE CARLOS PAZ?',
        options: ['MENOS DE 10M', 'MÁS DE 10M'],
        correctIndex: 0
        },
        {
        prompt: 'UNA DE LAS GRANDES ATRACCIONES TURÍSTICAS DE CÓRDOBA ES LA “CUMBRECITA” Y UNO DE LOS ESTRENOS CINEMATOGRÁFICOS DEL AÑO 2026 FUE “CUMBRES BORRASCOSAS”. ¿QUÉ ACTRIZ FUE LA PROTAGONISTA?',
        options: ['MARGOT ROBBIE', 'ZENDAYA'],
        correctIndex: 0
        },
        {
        prompt: 'LA “OCTOBER FEST” ES LA FIESTA DE LA CERVEZA MÁS IMPORTANTE DE NUESTRO PAÍS Y SE CELEBRA EN VILLA GENERAL BELGRANO. ¿CON QUÉ APODO ES CONOCIDO EL QUITO DE FUTBOL BELGRANO DE CÓRDOBA?',
        options: ['LA GLORIA', 'LOS PIRATAS'],
        correctIndex: 1
        },
        {
        prompt: 'LA MONA JIMÉNEZ ES UN ICONO CORDOBÉS DE LA MÚSICA. ¿CUÁL DE ESTOS SIMIOS COMPARTE EL 98.8% DE GENES CON EL SER HUMANO?',
        options: ['EL CHIMPANCÉ', 'EL ORANGUTÁN'],
        correctIndex: 0
        },
        {
        prompt: 'EN CÓRDOBA A LOS LADRONES LE DICEN “CHORRO” Y LOS QUE CUIDAN LOS AUTOS EN LA VÍA PÚBLICA “NARAJITAS”. ¿LA BANDERA DE QUÉ PAÍS TIENE COLOR NARANJA?',
        options: ['ESCOCIA', 'IRLANDA'],
        correctIndex: 1
        },
        {
        prompt: 'EN CÓRDOBA ESTÁ RIO CUATRO, RIO SEGUNDO Y RIO TERCERO. ¿EN ABRIL DEL 2026 QUE BANDA ESTUVO PRIMERA EN EL TOP 50 DE ARGENTINA? ',
        options: ['BRASIL', 'COLOMBIA'],
        correctIndex: 0
        },
        {
        prompt: '¿CUÁL DE ESTOS ES UN LENGUAJE DE ESTILOS PARA PÁGINAS WEB?',
        options: ['LA T Y LA M', 'BTS'],
        correctIndex: 1
        },
        {
        prompt: '“CHOMASO” ES UN ADJETIVO CALIFICATIVO MUY UTILIZADO EN LA PROVINCIA DE CÓRDOBA. ¿”TU” ES UN ADJETIVO…?',
        options: ['DEMOSTRATIVO', 'POSESIVO'],
        correctIndex: 1
        },
        {
        prompt: 'EN LOS ÚLTIMOS AÑOS PEDRO ALFONSO LIDERÓ LA TAQUILLA DE LAS REVISTAS DE CARLOS PAZ. ¿CÓMO SE LLAMÓ LA OBRA QUE LLEVÓ ADELANTE EN EL VERANO DEL 2026?',
        options: ['MISTERIO EN LA CABAÑA', 'CORTOCIRCUITO'],
        correctIndex: 1
        },
        {
        prompt: '“TALLERES” ES UNO DE LOS EQUIPOS DE FUTBOL MÁS FAMOSOS DE CÓRDOBA. ¿CUÁL DE ESTOS MÚSICOS INTERPRETÓ A UN MECÁNICO EN UNA RECORDADA FICCIÓN DE POLKA?',
        options: ['PAPO', 'JUANSE'],
        correctIndex: 0
        },
        {
        prompt: 'SANTIAGO ES LA CAPITAL DE CHILE, PERO SI HABLAMOS DE ARGENTINA UNO DE LOS SANTIAGOS MÁS FAMOSOS FUE SANTIAGO BAL. ¿QUÉ FAMOSA FUE LA POPULARIZÓ LA FRASE “TRÁELO A BAL”?',
        options: ['VALERIA ARCHIMO', 'AYELEN PALEO'],
        correctIndex: 1
        },
        {
        prompt: 'BELU NEGRI ES LA ÚNICA CHILENA DE LUZU TV PERO “NEGRI” NO ES EL APELLIDO QUE TIENE EN SU DOCUMENTO. ¿CUÁL ES SU VERDADERO APELLIDO?',
        options: ['CABEZAS', 'MORENO'],
        correctIndex: 0
        },
        {
        prompt: 'LA PLAZA DE ARMAS ES EL CENTRO HISTÓRICO DE LA CIUDAD, SI TRADUCIMOS AL INGLÉS LA PALABRA “ARMAS” TENEMOS QUE DECIR “GUN”. ¿CUÁL DE ESTOS TEMAS ES DE LOS GUNS N’ ROSES?',
        options: ['NOVEMBER', 'PURPLE RAIN'],
        correctIndex: 0
        },
        {
        prompt: 'UNA MULETILLA MUY USADA EN CHILE ES “PO”. ¿DE QUÉ COLOR ERA EL PERSONAJE PO EN LOS TELETUBIES?',
        options: ['VERDE', 'ROJO'],
        correctIndex: 1
        },
        {
        prompt: '“LAS CONDES” ES UN BARRIO DE SANTIAGO DE CHILE EN DONDE SE CONCENTRAN NUMEROSOS EDIFICIOS CORPORATIVOS. ¿CÓMO SE LLAMABA EL CONDE DE FLORICIENTA?',
        options: ['MAXIMILIANO AGUSTÍN DEL POZO', 'MÁXIMO AUGUSTO CALDERON DE LA OLLA'],
        correctIndex: 1
        },
        {
        prompt: 'VIÑA DEL MAR ES UNA CIUDAD TURÍSTICA COSTERA AL NORESTE DE LA CIUDAD DE SANTIAGO DE CHILE Y MUCHOS ARTISTAS ESTUVIERON PRESENTES EN EL EVENTO MUSICAL QUE SE CELEBRA CADA AÑO EN ESE LUGAR. ¿EN QUÉ REALITY SHOW SE HIZO FAMOSA FLOR VIGNA? ',
        options: ['BAILANDO POR UN SUEÑO', 'COMBATE'],
        correctIndex: 1
        },
        {
        prompt: 'EN CHILE A LA HORA DEL TÉ SE LE DICE “LA ONCE”. ¿CÓMO SE LLAMA LA ACTRIZ QUE PROTAGONIZÓ EL PAPEL DE ELEVEN EN STRANGER THINGS?',
        options: ['MILLIE BOBBIE BROWN', 'ANYA TAYLOR JOY'],
        correctIndex: 0
        },
        {
        prompt: 'LA PALABRA “HUEVON” SE PRONUNCIA “WEON”, ES EL CHILENISMO MÁS FAMOSO, SU SIGNIFICA VARÍA DESDE UN INSULTO HASTA UN SINÓNIMO DE AMIGO. ¿A QUÉ FAMOSO SE LE VIERON LOS HUEVOS EN LA REVISTA CARAS?',
        options: ['BERNARDO NEUSTADT', 'JULIO GRONDONA'],
        correctIndex: 0
        },
        {
        prompt: 'LA CEDE PRESIDENCIAL CHILENA ES EL PALACIO DE LA MONEDA. ¿AL LADO DE LA MONEDA QUE TIENE EL NÚMERO CON EL VALOR DE LA MISMA COMO SE LE SUELE DECIR?',
        options: ['CARA', 'SECA'],
        correctIndex: 1
        },
        {
        prompt: 'EN EL 2010 CHILE SUFRIÓ EL SEGUNDO TERREMOTO MÁS GRANDE DE SU HISTORIA. ¿CÓMO SE LLAMA LA CANCIÓN DE DADDY YANKEE QUE EN LA LETRA DICE “TERREMOTO TERREMOTO DALE DURO”?',
        options: ['SHAKY', 'DURA'],
        correctIndex: 0
        },
        {
        prompt: 'PABLO NERUDA FUE UN POETA Y POLÍTICO CHILENO Y SU POEMA MÁS FAMOSO ES EL POEMA 20, SEGÚN EL POEMA “EL AMOR” DE JOSÉ MARIA LISTORTI ¿QUIENES SE EXTINGUIERON POR FALTA DE AMOR?',
        options: ['EL MAMUT LANUDO', 'LOS DINOSAURIOS'],
        correctIndex: 1
        }
    ];

    const views = {
        intro: document.getElementById('viewIntro'),
        question: document.getElementById('viewQuestion'),
        results: document.getElementById('viewResults')
    };

    const playerCountButtons = document.querySelectorAll('.player-count-btn');
    const hudPlayerBadge = document.getElementById('hudPlayerBadge');
    const hudPointsBadge = document.getElementById('hudPointsBadge');
    const timerRing = document.getElementById('timerRing');
    const timerQuestionNum = document.getElementById('timerQuestionNum');
    const timerSecondsText = document.getElementById('timerSecondsText');
    const questionText = document.getElementById('questionText');
    const timeoutBanner = document.getElementById('timeoutBanner');
    const btnOption0 = document.getElementById('btnOption0');
    const btnOption1 = document.getElementById('btnOption1');
    const feedbackOpt0 = document.getElementById('feedbackOpt0');
    const feedbackOpt1 = document.getElementById('feedbackOpt1');
    const resultsChart = document.getElementById('resultsChart');
    const btnPlayAgain = document.getElementById('btnPlayAgain');

    const CIRCLE_RADIUS = 52;
    const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * CIRCLE_RADIUS;
    timerRing.style.strokeDasharray = `${CIRCLE_CIRCUMFERENCE}`;
    timerRing.style.strokeDashoffset = '0';

    let timerIntervalId = null;
    let nextTurnTimeoutId = null;
    let scoreAnimFrameId = null;

    const state = {
        numPlayers: 1,
        roundIndex: 0, // 0 a 9 (10 preguntas por jugador)
        playerIndex: 0, // 0 a numPlayers - 1
        scores: [],
        playerDecks: [], // [jugador][pregunta0..9]
        timeRemaining: TURN_DURATION_SECONDS,
        turnLocked: false
    };

    function clearTimers() {
        if (timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
        }
        if (nextTurnTimeoutId) {
        clearTimeout(nextTurnTimeoutId);
        nextTurnTimeoutId = null;
        }
        if (scoreAnimFrameId) {
        cancelAnimationFrame(scoreAnimFrameId);
        scoreAnimFrameId = null;
        }
    }

    function showView(viewName) {
        Object.values(views).forEach((v) => v.classList.remove('is-active'));
        views[viewName].classList.add('is-active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Asigna 10 índices aleatorios sin repetir para cada jugador desde QUESTION_BANK
    function assignRandomDecks(bank, numPlayers, perPlayer) {
        const totalNeeded = numPlayers * perPlayer;
        if (bank.length < totalNeeded) {
        throw new Error(`Se necesitan al menos ${totalNeeded} preguntas en QUESTION_BANK.`);
        }

        const indices = Array.from({ length: bank.length }, (_, idx) => idx);
        for (let i = indices.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indices[i], indices[j]] = [indices[j], indices[i]];
        }

        const decks = [];
        for (let p = 0; p < numPlayers; p++) {
        const slice = indices.slice(p * perPlayer, (p + 1) * perPlayer);
        decks.push(slice.map((questionIdx) => bank[questionIdx]));
        }
        return decks;
    }

    function updateTimerVisual(secondsLeft) {
        const clamped = Math.max(0, Math.min(TURN_DURATION_SECONDS, secondsLeft));
        const ratio = clamped / TURN_DURATION_SECONDS;
        const offset = CIRCLE_CIRCUMFERENCE * (1 - ratio);

        timerRing.style.strokeDashoffset = `${offset}`;
        timerSecondsText.textContent = `${Math.ceil(clamped)}s`;

        // Verde inicial -> amarillo a la mitad (<= 50%) -> rojo al último cuarto (<= 25%)
        if (ratio <= 0.25) {
        timerRing.style.stroke = '#F45B2A';
        } else if (ratio <= 0.5) {
        timerRing.style.stroke = '#FFD426';
        } else {
        timerRing.style.stroke = '#1CC96B';
        }
    }

    function animateScoreChange(fromScore, toScore, delta) {
        if (scoreAnimFrameId) {
        cancelAnimationFrame(scoreAnimFrameId);
        }

        hudPointsBadge.classList.remove('is-positive', 'is-negative');
        if (delta > 0) {
        hudPointsBadge.classList.add('is-positive');
        } else if (delta < 0) {
        hudPointsBadge.classList.add('is-negative');
        }

        const duration = 550;
        const startTime = performance.now();

        function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        // Curva suave de desaceleración
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(fromScore + (toScore - fromScore) * eased);

        hudPointsBadge.textContent = `PUNTOS: ${currentVal}`;

        if (progress < 1) {
            scoreAnimFrameId = requestAnimationFrame(step);
        } else {
            hudPointsBadge.textContent = `PUNTOS: ${toScore}`;
            setTimeout(() => {
            hudPointsBadge.classList.remove('is-positive', 'is-negative');
            }, 450);
        }
        }

        scoreAnimFrameId = requestAnimationFrame(step);
    }

    function startGame(numPlayers) {
        clearTimers();
        state.numPlayers = numPlayers;
        state.roundIndex = 0;
        state.playerIndex = 0;
        state.scores = Array(numPlayers).fill(0);
        state.playerDecks = assignRandomDecks(QUESTION_BANK, numPlayers, QUESTIONS_PER_PLAYER);

        showView('question');
        renderTurn();
    }

    function renderTurn() {
        clearTimers();
        state.turnLocked = false;
        state.timeRemaining = TURN_DURATION_SECONDS;

        const currentQuestion = state.playerDecks[state.playerIndex][state.roundIndex];
        const currentScore = state.scores[state.playerIndex];

        hudPlayerBadge.textContent = `JUGADOR ${state.playerIndex + 1}`;
        hudPointsBadge.textContent = `PUNTOS: ${currentScore}`;
        hudPointsBadge.classList.remove('is-positive', 'is-negative');

        timerQuestionNum.textContent = `${state.roundIndex + 1}`;
        updateTimerVisual(state.timeRemaining);

        questionText.textContent = currentQuestion.prompt;
        timeoutBanner.hidden = true;

        feedbackOpt0.textContent = '';
        feedbackOpt1.textContent = '';
        feedbackOpt0.className = 'option-feedback';
        feedbackOpt1.className = 'option-feedback';

        [btnOption0, btnOption1].forEach((btn, idx) => {
        btn.disabled = false;
        btn.textContent = currentQuestion.options[idx];
        btn.className = 'option-btn';
        });

        const tickIntervalMs = 100;
        const startTimestamp = performance.now();

        timerIntervalId = setInterval(() => {
        if (state.turnLocked) return;
        const elapsedSec = (performance.now() - startTimestamp) / 1000;
        const remaining = TURN_DURATION_SECONDS - elapsedSec;

        if (remaining <= 0) {
            updateTimerVisual(0);
            handleTimeout();
        } else {
            updateTimerVisual(remaining);
        }
        }, tickIntervalMs);
    }

    function handleOptionClick(selectedIndex) {
        if (state.turnLocked) return;
        state.turnLocked = true;
        clearTimers();

        const currentQuestion = state.playerDecks[state.playerIndex][state.roundIndex];
        const isCorrect = selectedIndex === currentQuestion.correctIndex;
        const prevScore = state.scores[state.playerIndex];
        const delta = isCorrect ? POINTS_CORRECT : POINTS_INCORRECT;
        const nextScore = prevScore + delta;

        state.scores[state.playerIndex] = nextScore;

        btnOption0.disabled = true;
        btnOption1.disabled = true;

        const chosenBtn = selectedIndex === 0 ? btnOption0 : btnOption1;
        const otherBtn = selectedIndex === 0 ? btnOption1 : btnOption0;
        const chosenFeedback = selectedIndex === 0 ? feedbackOpt0 : feedbackOpt1;

        otherBtn.classList.add('is-dimmed');

        if (isCorrect) {
        chosenBtn.classList.add('is-chosen-correct');
        chosenFeedback.textContent = 'CORRECTO!';
        chosenFeedback.classList.add('is-correct');
        } else {
        chosenBtn.classList.add('is-chosen-wrong');
        chosenFeedback.textContent = 'INCORRECTO :(';
        chosenFeedback.classList.add('is-incorrect');
        }

        animateScoreChange(prevScore, nextScore, delta);
        scheduleNextTurn();
    }

    function handleTimeout() {
        if (state.turnLocked) return;
        state.turnLocked = true;
        clearTimers();

        const prevScore = state.scores[state.playerIndex];
        const nextScore = prevScore + POINTS_TIMEOUT;
        state.scores[state.playerIndex] = nextScore;

        btnOption0.disabled = true;
        btnOption1.disabled = true;
        btnOption0.classList.add('is-dimmed');
        btnOption1.classList.add('is-dimmed');

        timeoutBanner.hidden = false;
        animateScoreChange(prevScore, nextScore, POINTS_TIMEOUT);
        scheduleNextTurn();
    }

    function scheduleNextTurn() {
        nextTurnTimeoutId = setTimeout(() => {
        // Orden por rondas: primero cada jugador responde su pregunta N, luego pasamos a N+1
        if (state.playerIndex < state.numPlayers - 1) {
            state.playerIndex += 1;
            renderTurn();
        } else if (state.roundIndex < QUESTIONS_PER_PLAYER - 1) {
            state.roundIndex += 1;
            state.playerIndex = 0;
            renderTurn();
        } else {
            renderResultsView();
            showView('results');
        }
        }, NEXT_TURN_DELAY_MS);
    }

    function renderResultsView() {
        resultsChart.innerHTML = '';

        const maxScore = Math.max(...state.scores);
        const barColors = ['#FFA726', '#E68A2E', '#DF8027', '#D67520'];

        const columns = state.scores.map((score, idx) => {
        const col = document.createElement('div');
        col.className = 'result-column';
        col.setAttribute('role', 'listitem');

        const scoreLabel = document.createElement('span');
        scoreLabel.className = 'result-score-label';
        scoreLabel.textContent = `${score}`;

        const bar = document.createElement('div');
        bar.className = 'result-bar';
        bar.style.backgroundColor = barColors[idx % barColors.length];

        // Porcentaje de altura respecto al puntaje más alto (mínimo 8% si tiene puntaje positivo)
        let targetPercent = 0;
        if (maxScore > 0 && score > 0) {
            targetPercent = Math.max(8, Math.round((score / maxScore) * 100));
        } else if (maxScore <= 0 && score === maxScore) {
            targetPercent = 25;
        } else if (score > 0) {
            targetPercent = 25;
        }

        const playerLabel = document.createElement('span');
        playerLabel.className = 'result-player-label';
        playerLabel.textContent = `JUGADOR ${idx + 1}`;

        col.appendChild(scoreLabel);
        col.appendChild(bar);
        col.appendChild(playerLabel);
        resultsChart.appendChild(col);

        return { bar, targetPercent };
        });

        // Disparamos la animación de subida en el siguiente frame para que se vea el crecimiento de 0% al porcentaje
        requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            columns.forEach(({ bar, targetPercent }) => {
            bar.style.height = `${targetPercent}%`;
            });
        });
        });
    }

    playerCountButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
        const count = Number(btn.dataset.players);
        startGame(count);
        });
    });

    btnOption0.addEventListener('click', () => handleOptionClick(0));
    btnOption1.addEventListener('click', () => handleOptionClick(1));

    btnPlayAgain.addEventListener('click', () => {
        clearTimers();
        showView('intro');
    });
});