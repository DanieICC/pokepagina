const clueSession = Poke.session();
const clueInput = document.getElementById('clueInput');
const clueForm = document.getElementById('clueForm');
const clueButton = document.getElementById('clueGuess');
const clueStatus = document.getElementById('clueStatus');
const newClueButton = document.getElementById('newClueGame');
const guessRows = document.getElementById('guessRows');
const guessTableWrap = document.getElementById('guessTableWrap');

let targetPokemon = null;
let clueGameReady = false;
let completed = false;
const previousGuesses = new Set();

const statFields = [
    ['hp', 'PS'], ['attack', 'Ataque'], ['defense', 'Defensa'],
    ['special-attack', 'Ataque especial'], ['special-defense', 'Defensa especial'], ['speed', 'Velocidad']
];

function setClueBusy(busy) {
    clueInput.disabled = busy;
    clueButton.disabled = busy || !clueGameReady || completed;
    newClueButton.disabled = busy;
}

function valueCell(value, state, hint = '', hintDescription = '') {
    const cell = document.createElement('td');
    cell.className = `guess-cell ${state}`;
    const main = document.createElement('span');
    main.textContent = value;
    cell.append(main);
    if (hint) {
        const marker = document.createElement('small');
        marker.className = hint.includes('←') || hint.includes('→') ? 'comparison-arrow' : 'comparison-equal';
        marker.textContent = hint;
        if (hintDescription) {
            marker.title = hintDescription;
            marker.setAttribute('aria-label', hintDescription);
        }
        cell.append(marker);
    }
    return cell;
}

function numericCell(value, targetValue, formatter = item => String(item)) {
    if (value === targetValue) return valueCell(formatter(value), 'is-good', '=');
    if (value > targetValue) {
        return valueCell(formatter(value), 'is-bad', '← MENOR', 'El dato secreto es menor que tu intento.');
    }
    return valueCell(formatter(value), 'is-bad', 'MAYOR →', 'El dato secreto es mayor que tu intento.');
}

function typeCell(value, targetTypes, position) {
    const targetAtPosition = targetTypes[position] || '';
    const shown = value ? Poke.typeNames[value] || Poke.displayName(value) : '—';
    if (value === targetAtPosition) return valueCell(shown, 'is-good');
    if (value && targetTypes.includes(value)) return valueCell(shown, 'is-close');
    return valueCell(shown, 'is-bad');
}

function createGuessRow(guess, generation) {
    const row = document.createElement('tr');
    const targetTypes = targetPokemon.typeKeys;
    const guessTypes = guess.typeKeys;
    const nameMatches = guess.name === targetPokemon.name;
    row.append(valueCell(Poke.displayName(guess.name), nameMatches ? 'is-good' : 'is-bad'));
    row.append(numericCell(generation, targetPokemon.generation, value => `Gen. ${value ?? '—'}`));
    row.append(typeCell(guessTypes[0] || '', targetTypes, 0));
    row.append(typeCell(guessTypes[1] || '', targetTypes, 1));
    row.append(numericCell(guess.height, targetPokemon.height, value => `${value.toFixed(1)} m`));
    row.append(numericCell(guess.weight, targetPokemon.weight, value => `${value.toFixed(1)} kg`));
    statFields.forEach(([key]) => row.append(numericCell(guess.stats[key], targetPokemon.stats[key])));
    return row;
}

async function nuevaPartida() {
    const request = clueSession.start();
    targetPokemon = null;
    clueGameReady = false;
    completed = false;
    previousGuesses.clear();
    guessRows.replaceChildren();
    guessTableWrap.hidden = true;
    clueInput.value = '';
    setClueBusy(true);
    Poke.status(clueStatus, 'Preparando un Pokémon al azar…');

    try {
        const names = await Poke.getSpeciesList(request.signal);
        if (!request.current()) return;
        const randomName = names[Math.floor(Math.random() * names.length)];
        const pokemon = await Poke.getPokemon(randomName, request.signal);
        const generation = await Poke.getGeneration(pokemon.speciesUrl, request.signal);
        if (!request.current()) return;
        targetPokemon = { ...pokemon, generation };
        clueGameReady = true;
        setClueBusy(false);
        clueInput.focus();
        Poke.status(clueStatus, `Objetivo listo. La Pokédex contiene ${names.length} especies; escribe tu primer intento.`);
    } catch (error) {
        if (!request.current() || error.name === 'AbortError') return;
        setClueBusy(false);
        clueButton.disabled = true;
        Poke.status(clueStatus, error.message, 'error');
    }
}

async function compararPokemon() {
    if (!clueGameReady || completed) return;
    const name = Poke.normalize(clueInput.value);
    if (!name) {
        Poke.status(clueStatus, 'Escribe el nombre de un Pokémon antes de comparar.', 'error');
        clueInput.focus();
        return;
    }
    if (previousGuesses.has(name)) {
        Poke.status(clueStatus, 'Ya comparaste ese Pokémon. Prueba con otro nombre.', 'error');
        clueInput.focus();
        return;
    }

    const request = clueSession.start();
    clueInput.disabled = true;
    clueButton.disabled = true;
    Poke.status(clueStatus, 'Consultando los datos del Pokémon…');

    try {
        const guess = await Poke.getPokemon(name, request.signal);
        const generation = await Poke.getGeneration(guess.speciesUrl, request.signal);
        if (!request.current()) return;
        previousGuesses.add(name);
        guessRows.prepend(createGuessRow(guess, generation));
        guessTableWrap.hidden = false;
        clueInput.value = '';

        if (guess.name === targetPokemon.name) {
            completed = true;
            clueInput.disabled = true;
            clueButton.disabled = true;
            newClueButton.disabled = false;
            Poke.status(clueStatus, `¡Encontrado! El Pokémon era ${Poke.displayName(targetPokemon.name)}. Llevas ${previousGuesses.size} intento(s).`, 'success');
            newClueButton.focus();
        } else {
            clueInput.disabled = false;
            clueButton.disabled = false;
            Poke.status(clueStatus, `${Poke.displayName(guess.name)} comparado. Revisa los colores y las pistas de < o >.`, '');
            clueInput.focus();
        }
    } catch (error) {
        if (!request.current() || error.name === 'AbortError') return;
        clueInput.disabled = false;
        clueButton.disabled = false;
        Poke.status(clueStatus, error.message, 'error');
        clueInput.focus();
    }
}

clueForm.addEventListener('submit', event => {
    event.preventDefault();
    compararPokemon();
});
newClueButton.addEventListener('click', nuevaPartida);
nuevaPartida();


// Sugerencias de nombres para facilitar cada intento.
Poke.attachPokemonSuggestions(clueInput, { limit: 2000, max: 14 }).catch(() => {});
