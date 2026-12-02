const searchSession = Poke.session();
const searchInput = document.getElementById('pokemonInput');
const searchResult = document.getElementById('resultado');
const searchStatus = document.getElementById('searchStatus');
const retrySearch = document.getElementById('retrySearch');

const statLabels = {
    hp: 'PS', attack: 'Ataque', defense: 'Defensa',
    'special-attack': 'Ataque especial',
    'special-defense': 'Defensa especial', speed: 'Velocidad'
};

async function buscarPokemon() {
    const request = searchSession.start();
    const name = Poke.normalize(searchInput.value);
    retrySearch.hidden = true;
    searchResult.replaceChildren();
    searchResult.setAttribute('aria-busy', 'false');

    if (!name) {
        Poke.status(searchStatus, 'Escribe el nombre o número de un Pokémon.', 'error');
        searchInput.focus();
        return;
    }

    Poke.status(searchStatus, 'Buscando Pokémon…');
    searchResult.setAttribute('aria-busy', 'true');

    try {
        const pokemon = await Poke.getPokemon(name, request.signal);
        if (!request.current()) return;

        let image = null;
        let imageError = '';
        try {
            if (pokemon.sprite) image = await Poke.loadImage(pokemon.sprite, request.signal);
            else imageError = 'Este Pokémon no tiene una imagen disponible.';
        } catch (error) {
            if (error.name === 'AbortError') throw error;
            imageError = error.message;
        }
        if (!request.current()) return;

        const card = Poke.el('article', undefined, 'pokemon-card');
        const stage = Poke.el('div', undefined, 'sprite-stage');
        if (image) {
            image.alt = Poke.displayName(pokemon.name);
            stage.append(image);
        } else {
            stage.append(Poke.el('p', 'Imagen no disponible', 'hint'));
        }

        const number = Poke.el('p', `#${String(pokemon.id).padStart(3, '0')}`, 'eyebrow');
        const title = Poke.el('h2', Poke.displayName(pokemon.name));
        const types = Poke.el('div', undefined, 'types');
        pokemon.typeKeys.forEach((key, index) => {
            types.append(Poke.el('span', pokemon.types[index], `type type-${key}`));
        });

        const overview = Poke.el('dl', undefined, 'stats overview-stats');
        [
            ['Número', `#${pokemon.id}`],
            ['Altura', `${pokemon.height.toFixed(1)} m`],
            ['Peso', `${pokemon.weight.toFixed(1)} kg`]
        ].forEach(([label, value]) => {
            const group = Poke.el('div');
            group.append(Poke.el('dt', label), Poke.el('dd', value));
            overview.append(group);
        });

        const abilitiesSection = Poke.el('section', undefined, 'pokemon-data-section');
        abilitiesSection.append(Poke.el('h3', 'Habilidades'));
        const abilities = Poke.el('ul', undefined, 'ability-list');
        pokemon.abilities.forEach(ability => {
            const item = Poke.el('li');
            item.append(Poke.el('span', Poke.displayName(ability.name)));
            if (ability.hidden) item.append(Poke.el('small', 'Habilidad oculta'));
            abilities.append(item);
        });
        if (!pokemon.abilities.length) abilities.append(Poke.el('li', 'No hay habilidades registradas.'));
        abilitiesSection.append(abilities);

        const statsSection = Poke.el('section', undefined, 'pokemon-data-section');
        statsSection.append(Poke.el('h3', 'Estadísticas base'));
        const stats = Poke.el('dl', undefined, 'stats base-stats');
        Object.entries(statLabels).forEach(([key, label]) => {
            const group = Poke.el('div');
            group.append(Poke.el('dt', label), Poke.el('dd', String(pokemon.stats[key] ?? '—')));
            stats.append(group);
        });
        statsSection.append(stats);

        card.append(stage, number, title, types, overview, abilitiesSection, statsSection);
        searchResult.replaceChildren(card);
        Poke.status(searchStatus,
            imageError ? `Ficha encontrada. ${imageError}` : `${Poke.displayName(pokemon.name)} encontrado.`,
            imageError ? 'error' : 'success');
        retrySearch.hidden = !imageError;
    } catch (error) {
        if (!request.current() || error.name === 'AbortError') return;
        Poke.status(searchStatus, error.message, 'error');
        retrySearch.hidden = false;
    } finally {
        if (request.current()) searchResult.setAttribute('aria-busy', 'false');
    }
}

document.getElementById('searchForm').addEventListener('submit', event => {
    event.preventDefault();
    buscarPokemon();
});
retrySearch.addEventListener('click', buscarPokemon);
searchInput.addEventListener('input', () => {
    searchSession.start();
    searchResult.replaceChildren();
    searchResult.setAttribute('aria-busy', 'false');
    retrySearch.hidden = true;
    Poke.status(searchStatus, 'Pulsa Buscar para consultar este Pokémon.');
});
document.querySelectorAll('[data-search]').forEach(button => button.addEventListener('click', () => {
    searchInput.value = button.dataset.search;
    buscarPokemon();
}));


// Sugerencias por las letras ingresadas, incluyendo formas disponibles en PokéAPI.
Poke.attachPokemonSuggestions(searchInput, { limit: 2000, max: 14 }).catch(() => {});
