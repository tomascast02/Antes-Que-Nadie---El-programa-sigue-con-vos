document.addEventListener('DOMContentLoaded', () => {
    const gamesGrid = document.getElementById('gamesGrid');
    const gameCards = document.querySelectorAll('.game-card');

    function expandCard(card) {
        gameCards.forEach((item) => {
        item.classList.remove('is-expanded');
        item.setAttribute('aria-expanded', 'false');
        });

        gamesGrid.classList.add('has-expanded');
        card.classList.add('is-expanded');
        card.setAttribute('aria-expanded', 'true');
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function collapseAll() {
        gamesGrid.classList.remove('has-expanded');
        gameCards.forEach((item) => {
        item.classList.remove('is-expanded');
        item.setAttribute('aria-expanded', 'false');
        });
    }

    gameCards.forEach((card) => {
        card.addEventListener('click', (event) => {
        if (
            event.target.closest('.btn-close-game') ||
            event.target.closest('.btn-collapse')
        ) {
            event.stopPropagation();
            collapseAll();
            return;
        }

        if (!card.classList.contains('is-expanded')) {
            expandCard(card);
        }
        });

        card.addEventListener('keydown', (event) => {
        if ((event.key === 'Enter' || event.key === ' ') && !card.classList.contains('is-expanded')) {
            event.preventDefault();
            expandCard(card);
        }
        if (event.key === 'Escape' && card.classList.contains('is-expanded')) {
            collapseAll();
        }
        });
    });
    function applyYoutubeThumbnail(imgElement, videoId) {
    if (!imgElement || !videoId) return;

    const cleanId = videoId.trim();
    if (!cleanId || cleanId.startsWith('ID_')) return;

    imgElement.src = `https://img.youtube.com/vi/${cleanId}/maxresdefault.jpg`;

    imgElement.addEventListener(
        'error',
        () => {
        imgElement.src = `https://img.youtube.com/vi/${cleanId}/hqdefault.jpg`;
        },
        { once: true }
    );
    }

    // Miniatura del bloque En Vivo / Último programa
    const liveBox = document.querySelector('.live-player-box[data-live-id]');
    if (liveBox) {
    const liveImg = liveBox.querySelector('.live-thumb-img');
    applyYoutubeThumbnail(liveImg, liveBox.dataset.liveId);
    }

    // Miniaturas de los videos On Demand
    document.querySelectorAll('.video-card[data-video-id]').forEach((card) => {
    const thumbImg = card.querySelector('.video-thumb-img');
    applyYoutubeThumbnail(thumbImg, card.dataset.videoId);
    });
});