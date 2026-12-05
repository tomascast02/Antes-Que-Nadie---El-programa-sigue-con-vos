document.addEventListener('DOMContentLoaded', () => {
    const INITIAL_CELEBS_COUNT = 4;
    const MAX_CARDS_PER_PLAYER = 6;

    // Repositorio de famosos (nombre, edad real y ruta de imagen).
    // Las imágenes solo se cargan en el DOM cuando el famoso sale sorteado en una partida.
    const CELEBRITY_REPO = [
        { id: 'yoyi-francella', name: 'YOYI FRANCELLA', age: 32, image: '../Imagenes/famosos/yoyi-francella.jpg' },
        { id: 'diego-leuco', name: 'DIEGO LEUCO', age: 37, image: '../Imagenes/famosos/diego-leuco.jpg' },
        { id: 'mica-vazquez', name: 'MICA VAZQUEZ', age: 40, image: '../Imagenes/famosos/mica-vazquez.jpg' },
        { id: 'trinche', name: 'TRINCHE', age: 27, image: '../Imagenes/famosos/trinche.jpg' },
        { id: 'nico-occhiato', name: 'NICO OCCHIATO', age: 33, image: '../Imagenes/famosos/nico-occhiato.jpg' },
        { id: 'flor-jazmin', name: 'FLOR JAZMIN', age: 32, image: '../Imagenes/famosos/flor-jazmin.jpg' },
        { id: 'momi-giardina', name: 'MOMI GIARDINA', age: 45, image: '../Imagenes/famosos/momi-giardina.jpg' },
        { id: 'santi-talledo', name: 'SANTI TALLEDO', age: 37, image: '../Imagenes/famosos/santi-talledo.jpg' },
        { id: 'martin-garabal', name: 'MARTIN GARABAL', age: 38, image: '../Imagenes/famosos/martin-garabal.jpg' },
        { id: 'angela-torres', name: 'ANGELA TORRES', age: 28, image: '../Imagenes/famosos/angela-torres.jpg' },
        { id: 'marcos-giles', name: 'MARCOS GILES', age: 30, image: '../Imagenes/famosos/marcos-giles.jpg' },
        { id: 'pollo-alvarez', name: 'POLLO ALVAREZ', age: 43, image: '../Imagenes/famosos/pollo-alvarez.jpg' },
        { id: 'fede-popgold', name: 'FEDE POPGOLD', age: 34, image: '../Imagenes/famosos/fede-popgold.jpg' },
        { id: 'anita-esposito', name: 'ANITA ESPOSITO', age: 40, image: '../Imagenes/famosos/anita-esposito.jpg' },
        { id: 'cami-mayan', name: 'CAMI MAYAN', age: 27, image: '../Imagenes/famosos/cami-mayan.jpg' },
        { id: 'lucas-spadafora', name: 'LUCAS SPADAFORA', age: 26, image: '../Imagenes/famosos/lucas-spadafora.jpg' },
        { id: 'juli-castro', name: 'JULI CASTRO', age: 23, image: '../Imagenes/famosos/juli-castro.jpg' }, 
        { id: 'pestañela', name: 'PESTAÑELA', age: 30, image: '../Imagenes/famosos/pestañela.jpg' },
        { id: 'ferbo', name: 'FERBO', age: 29, image: '../Imagenes/famosos/ferbo.jpg' },
        { id: 'domi-faena', name: 'DOMI FAENA', age: 26, image: '../Imagenes/famosos/domi-faena.jpg' },
        { id: 'belu-negri', name: 'BELU NEGRI', age: 30, image: '../Imagenes/famosos/belu-negri.jpg' },
        { id: 'lucas-lezin', name: 'LUCAS LEZIN', age: 34, image: '../Imagenes/famosos/lucas-lezin.jpg' },
        { id: 'teo-delia', name: 'TEO DELIA', age: 26, image: '../Imagenes/famosos/teo-delia.jpg' },
        { id: 'sofi-calvo', name: 'SOFI CALVO', age: 33, image: '../Imagenes/famosos/sofi-calvo.jpg' }, 
        { id: 'la-gurisa', name: 'LA GURISA', age: 27, image: '../Imagenes/famosos/la-gurisa.jpg' }, // Verificar edad DE NUEVO
        { id: 'cris-vanadia', name: 'CRIS VANADIA', age: 32, image: '../Imagenes/famosos/cris-vanadia.jpg' },
        { id: 'lucas-ortega', name: 'LUCAS ORTEGA', age: 32, image: '../Imagenes/famosos/lucas-ortega.jpg' },
        { id: 'diego-castro', name: 'DIEGO CASTRO', age: 54, image: '../Imagenes/famosos/diego-castro.jpg' }, // Verificar edad DE NUEVO
        { id: 'cari-zampini', name: 'CARI ZAMPINI', age: 51, image: '../Imagenes/famosos/cari-zampini.jpg' },
        { id: 'gabriel-schultz', name: 'GABRIEL SCHULTZ', age: 52, image: '../Imagenes/famosos/gabriel-schultz.jpg' },
        { id: 'el-purre', name: 'EL PURRE', age: 29, image: '../Imagenes/famosos/el-purre.jpg' },
        { id: 'la-joaqui', name: 'LA JOAQUI', age: 32, image: '../Imagenes/famosos/la-joaqui.jpg' },
        { id: 'evita-luna', name: 'EVITTA LUNA', age: 28, image: '../Imagenes/famosos/evitta-luna.jpg' },
        { id: 'teo-podolsky', name: 'TEO PODOLSKY', age: 31, image: '../Imagenes/famosos/teo-podolsky.jpg' },
        { id: 'juan-cottet', name: 'JUAN COTTET', age: 25, image: '../Imagenes/famosos/juan-cottet.jpg' },
        { id: 'tati-roust', name: 'TATI ROUST', age: 31, image: '../Imagenes/famosos/tati-roust.jpg' },
        { id: 'el-pulpo', name: 'EL PULPO', age: 36, image: '../Imagenes/famosos/el-pulpo.jpg' },
        { id: 'el-turro', name: 'EL TURRO', age: 25, image: '../Imagenes/famosos/el-turro.jpg' },
        { id: 'agus-garcia', name: 'AGUS GARCIA', age: 30, image: '../Imagenes/famosos/agus-garcia.jpg' },
        { id: 'lizardo-ponce', name: 'LIZARDO PONCE', age: 36, image: '../Imagenes/famosos/lizardo-ponce.jpg' },
        { id: 'lali-esposito', name: 'LALI ESPÓSITO', age: 35, image: '../Imagenes/famosos/lali.jpg' },
        { id: 'tini-stoessel', name: 'TINI STOESSEL', age: 29, image: '../Imagenes/famosos/tini.png' },
        { id: 'ricardo-darin', name: 'RICARDO DARÍN', age: 69, image: '../Imagenes/famosos/ricardo-darin.jpeg' },
        { id: 'guillermo-francella', name: 'GUILLERMO FRANCELLA', age: 71, image: '../Imagenes/famosos/guillermo-francella.jpg' },
        { id: 'emilia-mernes', name: 'EMILIA MERNES', age: 30, image: '../Imagenes/famosos/emilia-mernes.jpg' },
        { id: 'nicki-nicole', name: 'NICKI NICOLE', age: 26, image: '../Imagenes/famosos/nicki-nicole.jpg' },
        { id: 'soledad-pastorutti', name: 'SOLEDAD PASTORUTTI', age: 46, image: '../Imagenes/famosos/soledad-pastorutti.jpg' },
        { id: 'abel-pintos', name: 'ABEL PINTOS', age: 42, image: '../Imagenes/famosos/abel-pintos.jpg' },
        { id: 'sofi-martinez', name: 'SOFI MARTÍNEZ', age: 33, image: '../Imagenes/famosos/sofi-martinez.jpg' },
        { id: 'lionel-messi', name: 'LIONEL MESSI', age: 39, image: '../Imagenes/famosos/lionel-messi.jpg' },
        { id: 'dibu-martinez', name: 'DIBU MARTÍNEZ', age: 34, image: '../Imagenes/famosos/dibu-martinez.jpg' },
        { id: 'julian-alvarez', name: 'JULIÁN ÁLVAREZ', age: 26, image: '../Imagenes/famosos/julian-alvarez.jpg' },
        { id: 'rodrigo-de-paul', name: 'RODRIGO DE PAUL', age: 32, image: '../Imagenes/famosos/rodrigo-de-paul.jpg' },
        { id: 'grego-rossello', name: 'GREGO ROSSELLO', age: 35, image: '../Imagenes/famosos/grego-rossello.jpg' },
        { id: 'marley', name: 'MARLEY', age: 56, image: '../Imagenes/famosos/marley.jpg' },
        { id: 'cande-molfese', name: 'CANDE MOLFESE', age: 35, image: '../Imagenes/famosos/cande-molfese.jpg' },
        { id: 'agustin-bernasconi', name: 'AGUSTÍN BERNASCONI', age: 30, image: '../Imagenes/famosos/agustin-bernasconi.jpg' },
        { id: 'zaira-nara', name: 'ZAIRA NARA', age: 38, image: '../Imagenes/famosos/zaira-nara.jpg' },
        { id: 'wanda-nara', name: 'WANDA NARA', age: 39, image: '../Imagenes/famosos/wanda-nara.jpg' },
        { id: 'chino-darin', name: 'CHINO DARÍN', age: 37, image: '../Imagenes/famosos/chino-darin.jpg' }
    ];

    const views = {
        intro: document.getElementById('viewIntro'),
        target: document.getElementById('viewTarget'),
        turns: document.getElementById('viewTurns'),
        inputs: document.getElementById('viewInputs'),
        results: document.getElementById('viewResults')
    };

    const playerCountButtons = document.querySelectorAll('.player-count-btn');
    const targetCelebritiesGrid = document.getElementById('targetCelebritiesGrid');
    const btnStartTurns = document.getElementById('btnStartTurns');

    const turnPlayerHeading = document.getElementById('turnPlayerHeading');
    const turnCardCounter = document.getElementById('turnCardCounter');
    const drawnCardsRow = document.getElementById('drawnCardsRow');
    const turnFeedbackMsg = document.getElementById('turnFeedbackMsg');
    const btnDameCarta = document.getElementById('btnDameCarta');
    const btnPassTurn = document.getElementById('btnPassTurn');

    const inputsForm = document.getElementById('inputsForm');
    const playerInputsGrid = document.getElementById('playerInputsGrid');
    const inputsErrorMsg = document.getElementById('inputsErrorMsg');

    const resultsObjectiveTitle = document.getElementById('resultsObjectiveTitle');
    const resultsTargetMiniGrid = document.getElementById('resultsTargetMiniGrid');
    const resultsOutcomeHeading = document.getElementById('resultsOutcomeHeading');
    const resultsPlayersList = document.getElementById('resultsPlayersList');
    const btnRestartGame = document.getElementById('btnRestartGame');

    const state = {
        numPlayers: 1,
        targetCelebs: [],
        targetSum: 0,
        deck: [],
        currentPlayerIndex: 0,
        playerHands: [] // [jugador][famosos pedidos en su turno]
    };

    function showView(name) {
        Object.values(views).forEach((v) => v.classList.remove('is-active'));
        views[name].classList.add('is-active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function shuffleArray(items) {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    }

    // Crea la tarjeta visual sin mostrar edades (para fase Banca, Turnos y cierre)
    function createCelebCard(celeb, showAge = false) {
        const card = document.createElement('article');
        card.className = 'celeb-card';

        const img = document.createElement('img');
        img.src = celeb.image;
        img.alt = celeb.name;
        img.loading = 'lazy';

        const overlay = document.createElement('div');
        overlay.className = 'celeb-card-gradient';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'celeb-card-name';
        nameSpan.textContent = showAge ? `${celeb.name} (${celeb.age})` : celeb.name;

        overlay.appendChild(nameSpan);
        card.appendChild(img);
        card.appendChild(overlay);
        return card;
    }

    function initMatch(numPlayers) {
        const neededCards = numPlayers * MAX_CARDS_PER_PLAYER;
        const totalNeeded = INITIAL_CELEBS_COUNT + neededCards;

        if (CELEBRITY_REPO.length < totalNeeded) {
        alert(`Agregá al menos ${totalNeeded} famosos en CELEBRITY_REPO para jugar con ${numPlayers} jugadores.`);
        return;
        }

        const shuffledRepo = shuffleArray(CELEBRITY_REPO);

        state.numPlayers = numPlayers;
        state.targetCelebs = shuffledRepo.slice(0, INITIAL_CELEBS_COUNT);
        state.targetSum = state.targetCelebs.reduce((acc, c) => acc + c.age, 0);
        state.deck = shuffledRepo.slice(INITIAL_CELEBS_COUNT, totalNeeded);
        state.currentPlayerIndex = 0;
        state.playerHands = Array.from({ length: numPlayers }, () => []);

        targetCelebritiesGrid.innerHTML = '';
        state.targetCelebs.forEach((celeb) => {
        targetCelebritiesGrid.appendChild(createCelebCard(celeb, false));
        });

        showView('target');
    }

    function renderTurnStage() {
        const playerNum = state.currentPlayerIndex + 1;
        const hand = state.playerHands[state.currentPlayerIndex];

        turnPlayerHeading.textContent = `TURNO: JUGADOR ${playerNum}`;
        turnCardCounter.textContent = `(${hand.length} / ${MAX_CARDS_PER_PLAYER} CARTAS)`;
        turnFeedbackMsg.textContent = '';

        drawnCardsRow.innerHTML = '';
        if (hand.length === 0) {
        const emptyMsg = document.createElement('p');
        emptyMsg.className = 'empty-hand-msg';
        emptyMsg.innerHTML = 'TODAVÍA NO PEDISTE CARTAS EN ESTE TURNO. TOCÁ <strong>DAMEEE</strong> PARA EMPEZAR.';
        drawnCardsRow.appendChild(emptyMsg);
        } else {
        hand.forEach((cardCeleb) => {
            drawnCardsRow.appendChild(createCelebCard(cardCeleb, false));
        });
        }

        btnDameCarta.disabled = hand.length >= MAX_CARDS_PER_PLAYER || state.deck.length === 0;
        if (hand.length >= MAX_CARDS_PER_PLAYER) {
        turnFeedbackMsg.textContent = 'ALCANZASTE EL MÁXIMO DE 6 CARTAS. TOCÁ WE MOVE PARA PASAR.';
        }
    }

    function handleDameCarta() {
        const hand = state.playerHands[state.currentPlayerIndex];
        if (hand.length >= MAX_CARDS_PER_PLAYER || state.deck.length === 0) return;

        const nextCard = state.deck.pop();
        hand.push(nextCard);
        renderTurnStage();
    }

    function handlePassTurn() {
        if (state.currentPlayerIndex < state.numPlayers - 1) {
        state.currentPlayerIndex += 1;
        renderTurnStage();
        } else {
        renderInputsStage();
        showView('inputs');
        }
    }

    function renderInputsStage() {
        inputsErrorMsg.hidden = true;
        playerInputsGrid.innerHTML = '';

        for (let i = 0; i < state.numPlayers; i++) {
        const box = document.createElement('div');
        box.className = 'player-input-box';

        const title = document.createElement('h4');
        title.className = 'player-input-box-title';
        title.textContent = `JUGADOR ${i + 1}`;

        const bancaLabel = document.createElement('label');
        bancaLabel.className = 'field-label';
        bancaLabel.setAttribute('for', `bancaInput-${i}`);
        bancaLabel.textContent = 'BANCA:';

        const bancaInput = document.createElement('input');
        bancaInput.type = 'number';
        bancaInput.min = '0';
        bancaInput.step = '1';
        bancaInput.id = `bancaInput-${i}`;
        bancaInput.className = 'num-field banca-input';
        bancaInput.required = true;

        const edadLabel = document.createElement('label');
        edadLabel.className = 'field-label';
        edadLabel.setAttribute('for', `edadInput-${i}`);
        edadLabel.textContent = 'EDAD CALCULADA:';

        const edadInput = document.createElement('input');
        edadInput.type = 'number';
        edadInput.min = '0';
        edadInput.step = '1';
        edadInput.id = `edadInput-${i}`;
        edadInput.className = 'num-field edad-input';
        edadInput.required = true;

        box.appendChild(title);
        box.appendChild(bancaLabel);
        box.appendChild(bancaInput);
        box.appendChild(edadLabel);
        box.appendChild(edadInput);

        playerInputsGrid.appendChild(box);
        }
    }

    function evaluatePlayers(entries, targetSum) {
        const validEntries = entries.map((entry) => {
        const diff = targetSum - entry.calculatedAge;
        const busted = entry.calculatedAge > targetSum;
        const overshoot = busted ? entry.calculatedAge - targetSum : 0;
        return {
            ...entry,
            diff,
            busted,
            overshoot,
            status: 'loser'
        };
        });

        const nonBusted = validEntries.filter((p) => !p.busted);

        if (nonBusted.length > 0) {
        // Menor diferencia positiva (0 = exacto) gana
        const bestDiff = Math.min(...nonBusted.map((p) => p.diff));
        nonBusted.forEach((p) => {
            if (p.diff === bestDiff) {
            p.status = 'winner';
            }
        });
        return {
            hasWinner: true,
            allBusted: false,
            evaluated: validEntries
        };
        }

        // Si todos se pasaron: ninguno gana, pero destacamos al que menos se pasó
        const minOvershoot = Math.min(...validEntries.map((p) => p.overshoot));
        validEntries.forEach((p) => {
        if (p.overshoot === minOvershoot) {
            p.status = 'closest-bust';
        }
        });

        return {
        hasWinner: false,
        allBusted: true,
        evaluated: validEntries
        };
    }

    function renderResultsStage(evaluationResult) {
        resultsObjectiveTitle.textContent = `OBJETIVO: ${state.targetSum}`;

        resultsTargetMiniGrid.innerHTML = '';
        state.targetCelebs.forEach((celeb) => {
        resultsTargetMiniGrid.appendChild(createCelebCard(celeb, true));
        });

        const winnersCount = evaluationResult.evaluated.filter((p) => p.status === 'winner').length;

        if (evaluationResult.hasWinner) {
        resultsOutcomeHeading.textContent = winnersCount > 1 ? 'GANADORES!' : 'GANADOR!';
        } else {
        resultsOutcomeHeading.textContent = 'SIN GANADOR';
        }

        resultsPlayersList.innerHTML = '';

        if (evaluationResult.allBusted) {
        const note = document.createElement('p');
        note.className = 'results-no-winner-note';
        note.textContent = 'TODOS SE PASARON DEL NÚMERO OBJETIVO. DESTACADO: QUIEN MENOS SE PASÓ.';
        resultsPlayersList.appendChild(note);
        }

        evaluationResult.evaluated.forEach((player) => {
        const card = document.createElement('article');
        card.className = 'summary-card';

        let tagText = 'PERDEDOR';
        if (player.status === 'winner') {
            card.classList.add('is-winner');
            tagText = 'GANADOR';
        } else if (player.status === 'closest-bust') {
            card.classList.add('is-closest-bust');
            tagText = `SE PASÓ POR +${player.overshoot} (MENOR EXCESO)`;
        } else {
            card.classList.add('is-loser');
            tagText = player.busted ? `SE PASÓ POR +${player.overshoot}` : 'PERDEDOR';
        }

        const tagEl = document.createElement('span');
        tagEl.className = 'summary-tag';
        tagEl.textContent = tagText;

        const nameEl = document.createElement('h4');
        nameEl.className = 'summary-player-name';
        nameEl.textContent = `JUGADOR ${player.playerIndex + 1}`;

        const bancaLbl = document.createElement('p');
        bancaLbl.className = 'summary-metric-label';
        bancaLbl.textContent = 'BANCA:';

        const bancaVal = document.createElement('p');
        bancaVal.className = 'summary-metric-val';
        bancaVal.textContent = `${player.banca}`;

        const edadLbl = document.createElement('p');
        edadLbl.className = 'summary-metric-label';
        edadLbl.textContent = 'EDAD CALCULADA:';

        const edadVal = document.createElement('p');
        edadVal.className = 'summary-metric-val';
        edadVal.textContent = `${player.calculatedAge}`;

        card.appendChild(tagEl);
        card.appendChild(nameEl);
        card.appendChild(bancaLbl);
        card.appendChild(bancaVal);
        card.appendChild(edadLbl);
        card.appendChild(edadVal);

        resultsPlayersList.appendChild(card);
        });
    }

    playerCountButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
        initMatch(Number(btn.dataset.players));
        });
    });

    btnStartTurns.addEventListener('click', () => {
        state.currentPlayerIndex = 0;
        renderTurnStage();
        showView('turns');
    });

    btnDameCarta.addEventListener('click', handleDameCarta);
    btnPassTurn.addEventListener('click', handlePassTurn);

    inputsForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const entries = [];
        let hasInvalid = false;

        for (let i = 0; i < state.numPlayers; i++) {
        const bancaValRaw = document.getElementById(`bancaInput-${i}`).value.trim();
        const edadValRaw = document.getElementById(`edadInput-${i}`).value.trim();

        const banca = Number(bancaValRaw);
        const calculatedAge = Number(edadValRaw);

        if (
            bancaValRaw === '' ||
            edadValRaw === '' ||
            Number.isNaN(banca) ||
            Number.isNaN(calculatedAge) ||
            banca < 0 ||
            calculatedAge < 0
        ) {
            hasInvalid = true;
            break;
        }

        entries.push({
            playerIndex: i,
            banca,
            calculatedAge
        });
        }

        if (hasInvalid) {
        inputsErrorMsg.hidden = false;
        return;
        }

        inputsErrorMsg.hidden = true;
        const evaluation = evaluatePlayers(entries, state.targetSum);
        renderResultsStage(evaluation);
        showView('results');
    });

    btnRestartGame.addEventListener('click', () => {
        showView('intro');
    });
});