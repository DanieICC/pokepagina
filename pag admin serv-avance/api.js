/* Funciones compartidas para consultar PokéAPI. */
window.Poke = (() => {
    const API = 'https://pokeapi.co/api/v2';
    const typeNames = {
        normal: 'Normal', fire: 'Fuego', water: 'Agua', electric: 'Eléctrico',
        grass: 'Planta', ice: 'Hielo', fighting: 'Lucha', poison: 'Veneno',
        ground: 'Tierra', flying: 'Volador', psychic: 'Psíquico', bug: 'Bicho',
        rock: 'Roca', ghost: 'Fantasma', dragon: 'Dragón', dark: 'Siniestro',
        steel: 'Acero', fairy: 'Hada'
    };
    const cache = new Map();

    function normalize(value) {
        return String(value ?? '').trim().toLowerCase().normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/♀/g, '-f').replace(/♂/g, '-m')
            .replace(/[.’']/g, '').replace(/\s+/g, '-')
            .replace(/-+/g, '-');
    }

    function displayName(name) {
        const special = {
            'nidoran-f': 'Nidoran ♀', 'nidoran-m': 'Nidoran ♂',
            'mr-mime': 'Mr. Mime', 'mime-jr': 'Mime Jr.',
            'type-null': 'Type: Null', 'jangmo-o': 'Jangmo-o',
            'hakamo-o': 'Hakamo-o', 'kommo-o': 'Kommo-o',
            'flabebe': 'Flabébé'
        };
        if (special[name]) return special[name];
        return String(name ?? '').split('-').map(part => part ? part[0].toUpperCase() + part.slice(1) : '').join(' ');
    }

    async function fetchJSON(url, signal, timeout = 12000) {
        const controller = new AbortController();
        const abort = () => controller.abort();
        if (signal) {
            if (signal.aborted) controller.abort();
            else signal.addEventListener('abort', abort, { once: true });
        }
        let timedOut = false;
        const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeout);
        try {
            const response = await fetch(url, { signal: controller.signal });
            if (response.status === 404) throw new Error('No encontramos ese Pokémon o recurso. Revisa el nombre.');
            if (!response.ok) throw new Error('PokéAPI no está disponible en este momento. Inténtalo de nuevo.');
            return await response.json();
        } catch (error) {
            if (timedOut) throw new Error('La conexión tardó demasiado. Vuelve a intentarlo.');
            if (error.name === 'AbortError') throw error;
            if (error instanceof TypeError) throw new Error('No se pudo conectar. Revisa tu conexión e inténtalo de nuevo.');
            throw error;
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abort);
        }
    }

    function cachedJSON(key, url, signal) {
        if (!signal && cache.has(key)) return cache.get(key);
        const request = fetchJSON(url, signal);
        if (!signal) {
            cache.set(key, request);
            request.catch(() => cache.delete(key));
        }
        return request;
    }

    function session() {
        let controller;
        let sequence = 0;
        return {
            start() {
                controller?.abort();
                controller = new AbortController();
                const id = ++sequence;
                return { signal: controller.signal, current: () => sequence === id };
            }
        };
    }

    async function getPokemon(input, signal) {
        const name = normalize(input);
        if (!/^(?:[1-9]\d*|[a-z0-9]+(?:-[a-z0-9]+)*)$/.test(name)) {
            throw new Error('Escribe un nombre o un número entero mayor que cero.');
        }
        const data = await fetchJSON(`${API}/pokemon/${encodeURIComponent(name)}`, signal);
        if (typeof data.name !== 'string' || !Number.isInteger(data.id) ||
            !Array.isArray(data.types) || !data.types.length ||
            !Array.isArray(data.stats) || !Number.isFinite(data.height) || !Number.isFinite(data.weight)) {
            throw new Error('La respuesta de PokéAPI llegó incompleta. Vuelve a intentarlo.');
        }
        const frontSprite = data.sprites?.front_default ||
            data.sprites?.other?.['official-artwork']?.front_default || null;
        const backSprite = data.sprites?.back_default ||
            data.sprites?.versions?.['generation-v']?.['black-white']?.animated?.back_default || null;
        return {
            name: data.name,
            id: data.id,
            speciesUrl: data.species?.url || null,
            sprite: frontSprite,
            frontSprite,
            backSprite,
            height: data.height / 10,
            weight: data.weight / 10,
            types: data.types.map(item => typeNames[item.type.name] || item.type.name),
            typeKeys: data.types.map(item => item.type.name),
            abilities: data.abilities.map(item => ({
                name: item.ability.name,
                hidden: Boolean(item.is_hidden)
            })),
            stats: Object.fromEntries(data.stats.map(item => [item.stat.name, item.base_stat])),
            baseExperience: data.base_experience ?? 0
        };
    }

    async function getGeneration(speciesUrl, signal) {
        if (!speciesUrl) return null;
        const data = await fetchJSON(speciesUrl, signal);
        const generation = data.generation?.name || '';
        const roman = generation.replace('generation-', '').toUpperCase();
        const values = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
        return values[roman] || null;
    }

    async function getPokemonNames(limit = 151, signal) {
        const url = `${API}/pokemon?limit=${limit}&offset=0`;
        const data = signal
            ? await fetchJSON(url, signal)
            : await cachedJSON(`pokemon-names:${limit}`, url);
        return Array.isArray(data.results) ? data.results.map(item => item.name) : [];
    }

    async function attachPokemonSuggestions(input, options = {}) {
        if (!input) return [];
        const limit = Number.isInteger(options.limit) ? options.limit : 2000;
        const max = Number.isInteger(options.max) ? options.max : 12;
        const listId = input.getAttribute('list');
        let list = listId ? document.getElementById(listId) : null;
        if (!list) {
            const id = `${input.id || 'pokemon'}Suggestions`;
            list = document.getElementById(id);
            if (!list) {
                list = document.createElement('datalist');
                list.id = id;
                document.body.append(list);
            }
            input.setAttribute('list', id);
        }

        const names = await getPokemonNames(limit);
        const update = () => {
            const query = normalize(input.value);
            list.replaceChildren();
            if (!query) return;
            names.filter(name => normalize(name).startsWith(query)).slice(0, max).forEach(name => {
                const option = document.createElement('option');
                option.value = displayName(name);
                list.append(option);
            });
        };
        input.addEventListener('input', update);
        input.addEventListener('focus', update);
        update();
        return names;
    }

    async function getSpeciesList(signal) {
        // La lista completa es idéntica en cada ronda; se conserva en memoria para no repetir la descarga.
        const data = await cachedJSON('species-list', `${API}/pokemon-species?limit=2000&offset=0`);
        if (signal?.aborted) throw new DOMException('Cancelado', 'AbortError');
        if (!Array.isArray(data.results) || !data.results.length) throw new Error('No se pudo cargar la lista de Pokémon.');
        return data.results.map(item => item.name);
    }

    async function getMove(name, signal) {
        const key = normalize(name);
        const data = await cachedJSON(`move:${key}`, `${API}/move/${encodeURIComponent(key)}`, signal);
        return {
            name: data.name,
            power: data.power,
            accuracy: data.accuracy,
            pp: data.pp || 10,
            type: data.type?.name || 'normal',
            category: data.damage_class?.name || 'status',
            priority: data.priority || 0,
            effectChance: data.effect_chance || data.meta?.ailment_chance || 0,
            meta: data.meta || {},
            shortEffect: data.effect_entries?.find(item => item.language?.name === 'en')?.short_effect || ''
        };
    }

    async function getType(name, signal) {
        return cachedJSON(`type:${name}`, `${API}/type/${encodeURIComponent(name)}`, signal);
    }


    function loadImage(src, signal) {
        return new Promise((resolve, reject) => {
            if (!src) return reject(new Error('Este Pokémon no tiene una imagen disponible.'));
            if (signal?.aborted) return reject(new DOMException('Cancelado', 'AbortError'));
            const img = new Image();
            let finished = false;
            const timer = setTimeout(() => finish(new Error('La imagen tardó demasiado en cargar.')), 10000);
            const abort = () => finish(new DOMException('Cancelado', 'AbortError'));
            function finish(error) {
                if (finished) return;
                finished = true;
                clearTimeout(timer);
                img.onload = img.onerror = null;
                signal?.removeEventListener('abort', abort);
                if (error) reject(error); else resolve(img);
            }
            img.onload = () => finish();
            img.onerror = () => finish(new Error('No se pudo cargar la imagen. Revisa tu conexión.'));
            signal?.addEventListener('abort', abort, { once: true });
            img.src = src;
        });
    }

    function status(element, message, tone = '') {
        if (!element) return;
        element.textContent = message;
        element.dataset.tone = tone;
    }

    function el(tag, text, className) {
        const node = document.createElement(tag);
        if (text !== undefined && text !== null) node.textContent = text;
        if (className) node.className = className;
        return node;
    }

    return {
        normalize, displayName, session, fetchJSON, getPokemon,
        getGeneration, getPokemonNames, attachPokemonSuggestions,
        getSpeciesList, getMove, getType, loadImage, status, el, typeNames
    };
})();
