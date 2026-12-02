const gameSession = Poke.session();
let pokemonCorrecto = '';
let gameState = 'loading';
let score = 0;
const answer = document.getElementById('respuesta');
const result = document.getElementById('resultado');
const stage = document.getElementById('gameStage');
const placeholder = document.getElementById('gamePlaceholder');
const stageText = document.getElementById('stageText');
const guessButton = document.getElementById('guessButton');
const revealButton = document.getElementById('revealButton');
const nextButton = document.getElementById('nextButton');
let image = document.getElementById('pokemon');

function setGameState(state) {
    gameState = state;
    answer.disabled = guessButton.disabled = revealButton.disabled = state !== 'ready';
    stage.setAttribute('aria-busy', String(state === 'loading'));
}

async function nuevoPokemon() {
    const request = gameSession.start();
    pokemonCorrecto = '';
    answer.value = '';
    image.hidden = true;
    image.classList.add('silhouette');
    image.alt = 'Silueta del Pokémon misterioso';
    image.removeAttribute('src');
    placeholder.hidden = false;
    stageText.textContent = 'Cargando imagen…';
    nextButton.textContent = 'Nuevo Pokémon';
    setGameState('loading');
    Poke.status(result, 'Cargando Pokémon…');

    try {
        const pokemon = await Poke.getPokemon(Math.floor(Math.random() * 151) + 1, request.signal);
        if (!pokemon.sprite) throw new Error('Este Pokémon no tiene una imagen disponible.');
        const loadedImage = await Poke.loadImage(pokemon.sprite, request.signal);
        if (!request.current()) return;
        loadedImage.id = 'pokemon';
        loadedImage.className = 'silhouette';
        loadedImage.alt = 'Silueta del Pokémon misterioso';
        image.replaceWith(loadedImage);
        image = loadedImage;
        pokemonCorrecto = pokemon.name;
        placeholder.hidden = true;
        setGameState('ready');
        Poke.status(result, 'Escribe tu respuesta. Puedes usar las sugerencias del campo.');
        answer.focus();
    } catch (error) {
        if (!request.current() || error.name === 'AbortError') return;
        setGameState('error');
        stageText.textContent = 'No pudimos preparar esta ronda.';
        Poke.status(result, error.message, 'error');
        nextButton.textContent = 'Reintentar carga';
    }
}

function reveal(correct) {
    setGameState('resolved');
    image.classList.remove('silhouette');
    image.alt = Poke.displayName(pokemonCorrecto);
    if (correct) {
        score++;
        document.getElementById('score').textContent = score;
    }
    Poke.status(result, correct
        ? `¡Correcto! Es ${Poke.displayName(pokemonCorrecto)}. +1 acierto.`
        : `Es ${Poke.displayName(pokemonCorrecto)}.`, correct ? 'success' : '');
    nextButton.focus();
}

function comprobar() {
    if (gameState !== 'ready') return;
    const guess = Poke.normalize(answer.value);
    if (!guess) {
        Poke.status(result, 'Escribe un nombre antes de adivinar.', 'error');
        answer.focus();
        return;
    }
    if (guess === Poke.normalize(pokemonCorrecto)) reveal(true);
    else Poke.status(result, 'No es ese. Inténtalo otra vez.', 'error');
}

document.getElementById('guessForm').addEventListener('submit', event => {
    event.preventDefault();
    comprobar();
});
nextButton.addEventListener('click', nuevoPokemon);
revealButton.addEventListener('click', () => {
    if (gameState === 'ready') reveal(false);
});
Poke.attachPokemonSuggestions(answer, { limit: 151, max: 12 }).catch(() => {});
nuevoPokemon();
