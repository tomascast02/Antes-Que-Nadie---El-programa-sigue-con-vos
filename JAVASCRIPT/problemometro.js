document.addEventListener('DOMContentLoaded', () => {
    const LEVELS = [
        { id: 'reza-malena', label: 'REZÁ MALENA', color: '#F45B2A' },
        { id: 'huevos-garganta', label: 'LOS HUEVOS EN LA GARGANTA', color: '#FFA726' },
        { id: 'quita-sueno', label: 'ME QUITA EL SUEÑO', color: '#FFD426' },
        { id: 'houston', label: 'HOUSTON,<br>TENEMOS UN PROBLEMA', color: '#1CC96B' },
        { id: 'lloradita', label: 'UNA LLORADITA<br>Y A SEGUIR', color: '#2D8CFF' },
        { id: 'exagerando', label: 'ESTAS EXAGERANDO', color: '#845EF7' },
        { id: 'white-people', label: 'WHITE PEOPLE<br>PROBLEM', color: '#FF6BB5' }
    ];

    // 7 historias fijas de prueba para el modo GENERAR
    const SAMPLE_AI_STORIES = [
        {
        title: 'Se borró el archivo antes de entregar',
        paragraphs: [
            'Estaba terminando un trabajo importante faltando veinte minutos para entregarlo y se me cerró el programa sin guardar la última parte.',
            'Por suerte tenía una copia vieja de hace un rato, pero rehacer todo contra reloj me subió el pulso a mil.'
        ]
        },
        {
        title: 'Llegar a la caja y que no pase el QR',
        paragraphs: [
            'Tengo todo el carrito cargado, hay fila atrás y justo cuando me toca pagar falla la conexión o no me lee el código en el celular.'
        ]
        },
        {
        title: 'Dudar si dejé la hornalla o la puerta abierta',
        paragraphs: [
            'Ya subí al colectivo y arranqué el viaje, pero me queda la duda de si apagué bien el fuego o si cerré con llave del todo.',
            'A veces es solo paranoia y otras te arruina el resto de la mañana hasta que volvés o chequeás.'
        ]
        },
        {
        title: 'Quedarse sin batería en el peor momento',
        paragraphs: [
            'Me quedé con 2% de batería justo cuando tenía que pedir viaje, avisar dónde estaba o leer una dirección importante en la calle.'
        ]
        },
        {
        title: 'Pedir algo sin picante y que pique igual',
        paragraphs: [
            'Aclaro tres veces que no coma picante porque no me cae bien, llega el plato y al primer bocado ya estoy transpirando y buscando agua.'
        ]
        },
        {
        title: 'Que no combine la remera con las zapatillas',
        paragraphs: [
            'Tengo el placard lleno y aun así siento que nada queda del todo bien con las zapatillas que quiero usar hoy.'
        ]
        },
        {
        title: 'Que se corte la música justo en el estribillo',
        paragraphs: [
            'Venía re metido en la canción, subiendo el volumen y cantando, y justo en la mejor parte se corta o cambia de tema.'
        ]
        }
    ];

    const views = {
        intro: document.getElementById('viewIntro'),
        generate: document.getElementById('viewGenerate'),
        custom: document.getElementById('viewCustom'),
        finished: document.getElementById('viewFinished')
    };

    const btnStartGenerate = document.getElementById('btnStartGenerate');
    const btnStartCustom = document.getElementById('btnStartCustom');
    const btnRestart = document.getElementById('btnRestart');

    // Elementos modo Generar
    const aiRoundIndicator = document.getElementById('aiRoundIndicator');
    const aiStoryTitle = document.getElementById('aiStoryTitle');
    const aiStoryBody = document.getElementById('aiStoryBody');
    const aiStatusHint = document.getElementById('aiStatusHint');
    const aiLevelsList = document.getElementById('aiLevelsList');
    const btnWeMoveAi = document.getElementById('btnWeMoveAi');

    // Elementos modo Armar
    const customRoundIndicator = document.getElementById('customRoundIndicator');
    const customLevelsList = document.getElementById('customLevelsList');
    const btnWeMoveCustom = document.getElementById('btnWeMoveCustom');

    // Elementos Terminado
    const finishedLevelsList = document.getElementById('finishedLevelsList');

    const state = {
        mode: null, // 'ai' | 'custom'
        step: 0, // 0 a 6
        confirmedAssignments: Array(7).fill(null),
        draftAiLevelIndex: null,
        activeCustomIndex: null
    };

    function showView(viewName) {
        Object.values(views).forEach((view) => view.classList.remove('is-active'));
        views[viewName].classList.add('is-active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function resetState() {
        state.mode = null;
        state.step = 0;
        state.confirmedAssignments = Array(7).fill(null);
        state.draftAiLevelIndex = null;
        state.activeCustomIndex = null;
    }

    function updateActionButtonLabel(button) {
        button.textContent = state.step === LEVELS.length - 1 ? 'TERMINADO' : 'WE MOVE!';
    }

    // --- MODO GENERAR ---
    function startAiMode() {
        resetState();
        state.mode = 'ai';
        renderAiStep();
        showView('generate');
    }

    function renderAiStep() {
        const story = SAMPLE_AI_STORIES[state.step];
        state.draftAiLevelIndex = null;

        aiRoundIndicator.textContent = `HISTORIA ${state.step + 1} DE ${LEVELS.length}`;
        aiStoryTitle.textContent = `“${story.title}”`;
        aiStoryBody.innerHTML = story.paragraphs.map((p) => `<p>${p}</p>`).join('');
        aiStoryBody.scrollTop = 0;

        aiStatusHint.textContent = 'Hacé clic en el lado oscuro del nivel que elijas. Podés cambiarlo antes de darle a “WE MOVE!”.';
        btnWeMoveAi.disabled = true;
        updateActionButtonLabel(btnWeMoveAi);

        aiLevelsList.innerHTML = '';

        LEVELS.forEach((level, index) => {
        const row = document.createElement('div');
        row.className = 'level-row';
        row.setAttribute('role', 'listitem');

        const badge = document.createElement('div');
        badge.className = 'level-badge';
        badge.style.backgroundColor = level.color;
        badge.innerHTML = level.label;

        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = 'level-slot-btn';
        slotBtn.dataset.index = String(index);

        slotBtn.addEventListener('click', () => {
            if (state.confirmedAssignments[index] !== null) return;

            state.draftAiLevelIndex = index;
            const cleanLevelName = level.label.replace(/<br\s*\/?>/gi, ' ');
            aiStatusHint.textContent = `Seleccionaste “${cleanLevelName}”. Podés cambiarlo o tocar “${btnWeMoveAi.textContent}” para confirmar.`;
            btnWeMoveAi.disabled = false;
            syncAiSlotsUI(story.title);
        });

        row.appendChild(badge);
        row.appendChild(slotBtn);
        aiLevelsList.appendChild(row);
        });

        syncAiSlotsUI(story.title);
    }

    function syncAiSlotsUI(currentStoryTitle) {
        const slotButtons = aiLevelsList.querySelectorAll('.level-slot-btn');

        slotButtons.forEach((btn, index) => {
        btn.classList.remove('is-selected-current', 'is-confirmed');
        const confirmedTitle = state.confirmedAssignments[index];

        if (confirmedTitle !== null) {
            btn.classList.add('is-confirmed');
            btn.disabled = true;
            btn.textContent = confirmedTitle;
        } else if (state.draftAiLevelIndex === index) {
            btn.classList.add('is-selected-current');
            btn.disabled = false;
            btn.textContent = currentStoryTitle;
        } else {
            btn.disabled = false;
            btn.textContent = 'Elegir este nivel';
        }
        });
    }

    function handleWeMoveAi() {
        if (state.draftAiLevelIndex === null) return;

        const story = SAMPLE_AI_STORIES[state.step];
        state.confirmedAssignments[state.draftAiLevelIndex] = story.title;
        state.draftAiLevelIndex = null;

        if (state.step < LEVELS.length - 1) {
        state.step += 1;
        renderAiStep();
        } else {
        renderFinishedView();
        showView('finished');
        }
    }

    // --- MODO ARMAR ---
    function startCustomMode() {
        resetState();
        state.mode = 'custom';
        renderCustomBoard();
        showView('custom');
    }

    function renderCustomBoard() {
        state.activeCustomIndex = null;
        customRoundIndicator.textContent = `HISTORIA ${state.step + 1} DE ${LEVELS.length}`;
        updateActionButtonLabel(btnWeMoveCustom);
        btnWeMoveCustom.disabled = true;

        customLevelsList.innerHTML = '';

        LEVELS.forEach((level, index) => {
        const row = document.createElement('div');
        row.className = 'level-row';
        row.setAttribute('role', 'listitem');

        const badge = document.createElement('div');
        badge.className = 'level-badge';
        badge.style.backgroundColor = level.color;
        badge.innerHTML = level.label;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'level-input';
        input.maxLength = 90;
        input.dataset.index = String(index);

        const cleanLevelName = level.label.replace(/<br\s*\/?>/gi, ' ');

        if (state.confirmedAssignments[index] !== null) {
            input.value = state.confirmedAssignments[index];
            input.disabled = true;
            input.classList.add('is-confirmed');
        } else {
            input.placeholder = `Título para ${cleanLevelName}...`;

            input.addEventListener('input', () => {
            const hasText = input.value.trim().length > 0;

            if (hasText) {
                state.activeCustomIndex = index;
                btnWeMoveCustom.disabled = false;
            } else if (state.activeCustomIndex === index) {
                state.activeCustomIndex = null;
                btnWeMoveCustom.disabled = true;
            }

            syncCustomInputsAvailability();
            });
        }

        row.appendChild(badge);
        row.appendChild(input);
        customLevelsList.appendChild(row);
        });

        syncCustomInputsAvailability();
    }

    function syncCustomInputsAvailability() {
        const inputs = customLevelsList.querySelectorAll('.level-input');

        inputs.forEach((inp, index) => {
        if (state.confirmedAssignments[index] !== null) {
            inp.disabled = true;
            return;
        }

        if (state.activeCustomIndex !== null && state.activeCustomIndex !== index) {
            inp.disabled = true;
        } else {
            inp.disabled = false;
        }
        });
    }

    function handleWeMoveCustom() {
        if (state.activeCustomIndex === null) return;

        const targetInput = customLevelsList.querySelector(
        `.level-input[data-index="${state.activeCustomIndex}"]`
        );
        if (!targetInput) return;

        const title = targetInput.value.trim();
        if (!title) return;

        state.confirmedAssignments[state.activeCustomIndex] = title;
        state.activeCustomIndex = null;

        if (state.step < LEVELS.length - 1) {
        state.step += 1;
        renderCustomBoard();
        } else {
        renderFinishedView();
        showView('finished');
        }
    }

    // --- VISTA TERMINADO ---
    function renderFinishedView() {
        finishedLevelsList.innerHTML = '';

        LEVELS.forEach((level, index) => {
        const row = document.createElement('div');
        row.className = 'level-row';
        row.setAttribute('role', 'listitem');

        const badge = document.createElement('div');
        badge.className = 'level-badge';
        badge.style.backgroundColor = level.color;
        badge.innerHTML = level.label;

        const resultBox = document.createElement('div');
        resultBox.className = 'level-result-box';
        const assigned = state.confirmedAssignments[index];

        if (assigned) {
            resultBox.textContent = assigned;
        } else {
            resultBox.classList.add('is-empty');
            resultBox.textContent = 'Sin historia asignada';
        }

        row.appendChild(badge);
        row.appendChild(resultBox);
        finishedLevelsList.appendChild(row);
        });
    }

    // --- EVENTOS ---
    btnStartGenerate.addEventListener('click', startAiMode);
    btnStartCustom.addEventListener('click', startCustomMode);
    btnWeMoveAi.addEventListener('click', handleWeMoveAi);
    btnWeMoveCustom.addEventListener('click', handleWeMoveCustom);

    btnRestart.addEventListener('click', () => {
        resetState();
        showView('intro');
    });
});