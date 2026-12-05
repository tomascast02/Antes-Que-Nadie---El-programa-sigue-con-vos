document.addEventListener('DOMContentLoaded', () => {
    const LEVELS = [
        { id: 'infierno', label: 'ARDERAS EN EL INFIERNO', color: '#F45B2A' },
        { id: 'guillotina', label: 'A LA GUILLOTINA', color: '#FFA726' },
        { id: 'preso', label: 'MARCHE PRESO', color: '#FFD426' },
        { id: 'probation', label: 'VA A PROBATION', color: '#1CC96B' },
        { id: 'ojos', label: 'OJOS QUE NO VEN', color: '#2D8CFF' },
        { id: 'desliz', label: 'PEQUEÑO DESLIZ', color: '#845EF7' },
        { id: 'pecado', label: 'QUIEN ESTE LIBRE DE PECADO...', color: '#FF6BB5' }
    ];

    // 7 historias fijas de prueba para el modo GENERAR
    const SAMPLE_AI_STORIES = [
        {
        title: 'El tupper devuelto vacío pero sin lavar',
        paragraphs: [
            'Un amigo me prestó comida rica para toda la semana y me trajo el tupper impecable. Al mes siguiente le presté yo una porción enorme y me lo devolvió con salsa seca pegada en las esquinas desde hace tres días.',
            'Encima cuando le pregunté si le había gustado me dijo que estaba bárbaro pero que justo no había tenido tiempo de pasarlo por la esponja. ¿Drama o falta de códigos?'
        ]
        },
        {
        title: 'Spoiler en el grupo cinco minutos después',
        paragraphs: [
            'Estábamos todos en el grupo avisando que recién íbamos a ver el final de la serie a la noche. Uno tiró un meme directo con el giro principal a las cuatro de la tarde y puso “ups, pensé que ya lo habían visto”.'
        ]
        },
        {
        title: 'Cambiar el plan de último momento por siesta',
        paragraphs: [
            'Habíamos quedado en vernos a tomar algo después de cursar. Media hora antes de salir me clavó un mensaje diciendo que se acostó a dormir diez minutos y se despertó sin ganas de moverse de la cama.',
            'Lo peor es que no era la primera vez en la semana, aunque admito que la siesta a veces pega fuerte.'
        ]
        },
        {
        title: 'Pedir solo un bocado y comerse la mitad',
        paragraphs: [
            'Nos pedimos algo dulce para compartir y, antes de arrancar, juramos que íbamos a mitad y mitad. Terminé pestañeando y ya habían desaparecido las mejores porciones con la excusa de que “era chiquito”.'
        ]
        },
        {
        title: 'Audio de cuatro minutos sin aviso previo',
        paragraphs: [
            'Me mandó un audio de cuatro minutos y medio contando un chisme que se resumía en dos frases. Cuando le pedí un resumen porque estaba en la calle, me respondió que tenía que escuchar el tono de voz para entender el contexto.'
        ]
        },
        {
        title: 'Guardar lugar en la fila y sumar a cinco',
        paragraphs: [
            'Estábamos esperando para entrar a un lugar y adelante había dos personas. De golpe llegaron cinco amigos más que “venían llegando” y se acomodaron todos adelante como si nada.'
        ]
        },
        {
        title: 'Decir “en cinco llego” cuando recién salís de bañarte',
        paragraphs: [
            'Clásico absoluto: el mensaje dice “estoy saliendo, cinco minutos”, pero la realidad es que todavía estás eligiendo remera y calculando el bondi.'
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
    const btnAiNext = document.getElementById('btnAiNext');

    // Elementos modo Armar
    const customRoundIndicator = document.getElementById('customRoundIndicator');
    const customLevelsList = document.getElementById('customLevelsList');
    const btnCustomNext = document.getElementById('btnCustomNext');

    // Elementos Terminado
    const finishedLevelsList = document.getElementById('finishedLevelsList');

    const state = {
        mode: null, // 'ai' | 'custom'
        step: 0, // 0 a 6
        confirmedAssignments: Array(7).fill(null), // títulos confirmados al pulsar WE MOVE!
        draftAiLevelIndex: null, // nivel elegido temporalmente en la ronda actual del modo Generar
        activeCustomIndex: null // índice del input en el que el usuario empezó a escribir en Armar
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
        btnAiNext.disabled = true;
        updateActionButtonLabel(btnAiNext);

        aiLevelsList.innerHTML = '';

        LEVELS.forEach((level, index) => {
        const row = document.createElement('div');
        row.className = 'level-row';
        row.setAttribute('role', 'listitem');

        const badge = document.createElement('div');
        badge.className = 'level-badge';
        badge.style.backgroundColor = level.color;
        badge.textContent = level.label;

        const slotBtn = document.createElement('button');
        slotBtn.type = 'button';
        slotBtn.className = 'level-slot-btn';
        slotBtn.dataset.index = String(index);

        slotBtn.addEventListener('click', () => {
            if (state.confirmedAssignments[index] !== null) return;

            // Permite cambiar libremente de opción mientras no se haya apretado WE MOVE!
            state.draftAiLevelIndex = index;
            aiStatusHint.textContent = `Seleccionaste “${level.label}”. Podés cambiarlo o tocar “${btnAiNext.textContent}” para confirmar.`;
            btnAiNext.disabled = false;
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

    function handleAiNext() {
        if (state.draftAiLevelIndex === null) return;

        const story = SAMPLE_AI_STORIES[state.step];
        // Fija la historia recién al presionar WE MOVE! / TERMINADO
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
        updateActionButtonLabel(btnCustomNext);
        btnCustomNext.disabled = true;

        customLevelsList.innerHTML = '';

        LEVELS.forEach((level, index) => {
        const row = document.createElement('div');
        row.className = 'level-row';
        row.setAttribute('role', 'listitem');

        const badge = document.createElement('div');
        badge.className = 'level-badge';
        badge.style.backgroundColor = level.color;
        badge.textContent = level.label;

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'level-input';
        input.maxLength = 90;
        input.dataset.index = String(index);

        if (state.confirmedAssignments[index] !== null) {
            input.value = state.confirmedAssignments[index];
            input.disabled = true;
            input.classList.add('is-confirmed');
        } else {
            input.placeholder = `Título para ${level.label}...`;

            input.addEventListener('input', () => {
            const hasText = input.value.trim().length > 0;

            if (hasText) {
                state.activeCustomIndex = index;
                btnCustomNext.disabled = false;
            } else if (state.activeCustomIndex === index) {
                // Si borró todo lo escrito en este input, libera los demás niveles disponibles
                state.activeCustomIndex = null;
                btnCustomNext.disabled = true;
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

    function handleCustomNext() {
        if (state.activeCustomIndex === null) return;

        const targetInput = customLevelsList.querySelector(
        `.level-input[data-index="${state.activeCustomIndex}"]`
        );
        if (!targetInput) return;

        const title = targetInput.value.trim();
        if (!title) return;

        // Fija el título en el nivel elegido (sin importar el orden de los niveles)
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
        badge.textContent = level.label;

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
    btnAiNext.addEventListener('click', handleAiNext);
    btnCustomNext.addEventListener('click', handleCustomNext);

    btnRestart.addEventListener('click', () => {
        resetState();
        showView('intro');
    });
});