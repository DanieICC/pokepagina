const roster = [
    { name: 'nidoking', ability: 'Sheer Force', nature: 'Timid', evs: { spa: 252, spd: 4, spe: 252 }, ivs: { atk: 0 }, moves: ['sludge-wave', 'earth-power', 'flamethrower', 'ice-beam'] },
    { name: 'miltank', gender: 'F', ability: 'Thick Fat', nature: 'Adamant', evs: { hp: 252, atk: 252, spd: 4 }, moves: ['double-edge', 'earthquake', 'curse', 'milk-drink'] },
    { name: 'scolipede', ability: 'Speed Boost', nature: 'Adamant', evs: { hp: 4, atk: 252, spe: 252 }, moves: ['protect', 'megahorn', 'poison-jab', 'swords-dance'] },
    { name: 'regidrago', ability: "Dragon's Maw", nature: 'Lonely', evs: { atk: 252, spa: 4, spe: 252 }, moves: ['dragon-dance', 'explosion', 'outrage', 'draco-meteor'] },
    { name: 'basculegion', gender: 'M', ability: 'Adaptability', nature: 'Adamant', evs: { hp: 252, atk: 252, spd: 4 }, moves: ['aqua-jet', 'wave-crash', 'liquidation', 'crunch'] },
    { name: 'skuntank', ability: 'Stench', nature: 'Naive', evs: { atk: 4, spa: 252, spe: 252 }, moves: ['flamethrower', 'explosion', 'dark-pulse', 'sludge-wave'] },
    { name: 'magmortar', ability: 'Flame Body', nature: 'Timid', evs: { spa: 252, spd: 4, spe: 252 }, ivs: { atk: 0 }, moves: ['overheat', 'flamethrower', 'thunderbolt', 'psychic'] },
    { name: 'xatu', ability: 'Synchronize', nature: 'Timid', evs: { spa: 252, spd: 4, spe: 252 }, ivs: { atk: 0 }, moves: ['air-slash', 'synchronoise', 'psychic', 'calm-mind'] },
    { name: 'polteageist', ability: 'Weak Armor', nature: 'Modest', evs: { hp: 4, spa: 252, spe: 252 }, ivs: { atk: 0 }, moves: ['shell-smash', 'shadow-ball', 'stored-power', 'giga-drain'] },
    { name: 'aerodactyl', ability: 'Rock Head', nature: 'Jolly', evs: { hp: 4, atk: 252, spe: 252 }, moves: ['double-edge', 'earthquake', 'giga-impact', 'rock-slide'] },
    { name: 'decidueye', ability: 'Overgrow', nature: 'Adamant', evs: { hp: 248, atk: 252, spd: 8 }, moves: ['spirit-shackle', 'brave-bird', 'leaf-blade', 'roost'] },
    { name: 'gorebyss', ability: 'Swift Swim', nature: 'Modest', evs: { hp: 4, spa: 252, spe: 252 }, ivs: { atk: 0 }, moves: ['rain-dance', 'surf', 'psychic', 'scald'] },
    { name: 'huntail', ability: 'Swift Swim', nature: 'Adamant', evs: { hp: 4, atk: 252, spe: 252 }, moves: ['rain-dance', 'double-edge', 'aqua-tail', 'waterfall'] },
    { name: 'golurk', ability: 'Iron Fist', nature: 'Adamant', evs: { hp: 252, atk: 252, spd: 4 }, moves: ['drain-punch', 'earthquake', 'fire-punch', 'thunder-punch'] },
    { name: 'sandy-shocks', ability: 'Protosynthesis', nature: 'Timid', evs: { spa: 252, spd: 4, spe: 252 }, ivs: { atk: 0 }, moves: ['sunny-day', 'power-gem', 'earth-power', 'thunderbolt'] },
    { name: 'incineroar', ability: 'Intimidate', nature: 'Adamant', evs: { hp: 252, atk: 252, spd: 4 }, moves: ['fake-out', 'parting-shot', 'flare-blitz', 'darkest-lariat'] },
    { name: 'vanilluxe', ability: 'Snow Warning', nature: 'Sassy', evs: { hp: 252, atk: 4, spd: 252 }, moves: ['aurora-veil', 'toxic', 'blizzard', 'explosion'] },
    { name: 'cinderace', ability: 'Libero', nature: 'Jolly', evs: { hp: 4, atk: 252, spe: 252 }, moves: ['acrobatics', 'high-jump-kick', 'pyro-ball', 'iron-head'] },
    { name: 'vikavolt', ability: 'Levitate', nature: 'Modest', evs: { hp: 252, spa: 252, spd: 4 }, ivs: { atk: 0 }, moves: ['energy-ball', 'bug-buzz', 'thunderbolt', 'flash-cannon'] },
    { name: 'avalugg', ability: 'Sturdy', nature: 'Adamant', evs: { hp: 252, atk: 252, def: 4 }, moves: ['body-press', 'avalanche', 'earthquake', 'superpower'] },
    { name: 'pikachu', ability: 'Lightning Rod', nature: 'Jolly', evs: { hp: 4, atk: 252, spe: 252 }, moves: ['volt-tackle', 'iron-tail', 'play-rough', 'reversal'] },
    { name: 'raichu', ability: 'Lightning Rod', nature: 'Timid', evs: { hp: 4, spa: 252, spe: 252 }, moves: ['fake-out', 'volt-switch', 'thunderbolt', 'thunder-wave'] }
];

const API_LEVEL = 50;
const setup = document.getElementById('battleSetup');
const arena = document.getElementById('battleArena');
const draftGrid = document.getElementById('draftGrid');
const draftStatus = document.getElementById('draftStatus');
const startButton = document.getElementById('startBattle');
const selectedCount = document.getElementById('selectedCount');
const moveButtons = document.getElementById('moveButtons');
const switchButtons = document.getElementById('switchButtons');
const battleStatus = document.getElementById('battleStatus');
const battleLog = document.getElementById('battleLog');
const turnNumber = document.getElementById('turnNumber');
const weatherLabel = document.getElementById('weatherLabel');

let options = [];
let selectedNames = new Set();
let playerTeam = [];
let enemyTeam = [];
let playerActive = 0;
let enemyActive = 0;
let turn = 1;
let busy = false;
let finished = false;
let weather = { name: 'normal', turns: 0 };
let playerVeil = 0;
let enemyVeil = 0;
let logs = [];

const natureChanges = {
    Timid: ['speed', 'attack'], Adamant: ['attack', 'special-attack'],
    Modest: ['special-attack', 'attack'], Jolly: ['speed', 'special-attack'],
    Lonely: ['attack', 'defense'], Naive: ['speed', 'special-defense'],
    Sassy: ['special-defense', 'speed']
};
const statKeyMap = { hp: 'hp', atk: 'attack', def: 'defense', spa: 'special-attack', spd: 'special-defense', spe: 'speed' };
const statNameMap = { hp: 'PS', attack: 'Ataque', defense: 'Defensa', 'special-attack': 'At. Esp.', 'special-defense': 'Def. Esp.', speed: 'Velocidad' };

function shuffle(items) {
    const copy = [...items];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function calculateStats(pokemon, set) {
    const values = {};
    const nature = natureChanges[set.nature] || [];
    Object.entries(statKeyMap).forEach(([short, key]) => {
        const base = pokemon.stats[key] || 1;
        const ev = set.evs?.[short] || 0;
        const iv = set.ivs?.[short] ?? 31;
        if (short === 'hp') values[key] = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * API_LEVEL) / 100) + API_LEVEL + 10;
        else {
            let stat = Math.floor(((2 * base + iv + Math.floor(ev / 4)) * API_LEVEL) / 100) + 5;
            if (nature[0] === key) stat = Math.floor(stat * 1.1);
            if (nature[1] === key) stat = Math.floor(stat * 0.9);
            values[key] = stat;
        }
    });
    return values;
}

function makeBattlePokemon(set, pokemon, moves) {
    const stats = calculateStats(pokemon, set);
    return {
        ...set,
        pokemon,
        level: API_LEVEL,
        stats,
        maxHp: stats.hp,
        hp: stats.hp,
        boosts: { attack: 0, defense: 0, 'special-attack': 0, 'special-defense': 0, speed: 0 },
        moves: moves.map(move => ({ ...move, currentPP: move.pp })),
        currentTypes: [...pokemon.typeKeys],
        status: '',
        toxicCount: 0,
        protected: false,
        justEntered: true,
        flinched: false,
        usedFirstTurn: false
    };
}

async function loadCandidate(set) {
    const pokemon = await Poke.getPokemon(set.name);
    const moves = await Promise.all(set.moves.map(name => Poke.getMove(name)));
    return makeBattlePokemon(set, pokemon, moves);
}

function addLog(message) {
    logs.unshift(message);
    logs = logs.slice(0, 8);
    renderLog();
}

function renderLog() {
    battleLog.replaceChildren();
    logs.forEach(message => {
        const item = document.createElement('li');
        item.textContent = message;
        battleLog.append(item);
    });
}

function updateDraft() {
    draftGrid.replaceChildren();
    options.forEach(pokemon => {
        const selected = selectedNames.has(pokemon.name);
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `team-option${selected ? ' is-selected' : ''}`;
        button.setAttribute('aria-pressed', String(selected));
        button.disabled = selectedNames.size >= 3 && !selected;
        const img = document.createElement('img');
        img.alt = '';
        img.loading = 'lazy';
        img.src = pokemon.pokemon.sprite || '';
        const info = document.createElement('span');
        info.className = 'team-option-info';
        const name = document.createElement('strong');
        name.textContent = `${Poke.displayName(pokemon.name)}${pokemon.gender ? ` (${pokemon.gender})` : ''}`;
        const ability = document.createElement('small');
        ability.textContent = `Habilidad: ${Poke.displayName(pokemon.ability.toLowerCase().replace(/['’]/g, ''))}`;
        const moves = document.createElement('small');
        moves.textContent = pokemon.moves.map(move => Poke.displayName(move.name)).join(' · ');
        const marker = document.createElement('b');
        marker.textContent = selected ? 'ELEGIDO' : 'ELEGIR';
        info.append(name, ability, moves);
        button.append(img, info, marker);
        button.addEventListener('click', () => {
            if (selectedNames.has(pokemon.name)) selectedNames.delete(pokemon.name);
            else if (selectedNames.size < 3) selectedNames.add(pokemon.name);
            updateDraft();
        });
        draftGrid.append(button);
    });
    selectedCount.textContent = selectedNames.size;
    startButton.disabled = selectedNames.size !== 3;
}

async function newDraft() {
    busy = true;
    finished = false;
    selectedNames = new Set();
    startButton.disabled = true;
    draftGrid.replaceChildren();
    Poke.status(draftStatus, 'Consultando Pokémon y movimientos en PokéAPI…');
    try {
        const randomSets = shuffle(roster).slice(0, 6);
        const loaded = [];
        for (let index = 0; index < randomSets.length; index += 2) {
            const batch = await Promise.all(randomSets.slice(index, index + 2).map(loadCandidate));
            loaded.push(...batch);
        }
        options = loaded;
        busy = false;
        Poke.status(draftStatus, 'Elige tres Pokémon. La IA usará las tres opciones restantes.', 'success');
        updateDraft();
    } catch (error) {
        busy = false;
        Poke.status(draftStatus, `${error.message} Pulsa el botón para intentarlo de nuevo.`, 'error');
        let retry = document.getElementById('retryDraft');
        if (!retry) {
            retry = document.createElement('button');
            retry.id = 'retryDraft';
            retry.type = 'button';
            retry.className = 'button secondary';
            retry.textContent = 'Reintentar carga';
            draftStatus.after(retry);
            retry.addEventListener('click', () => { retry.remove(); newDraft(); });
        }
    }
}

function effectiveStat(pokemon, key) {
    let value = pokemon.stats[key];
    const stage = pokemon.boosts[key] || 0;
    value = stage >= 0 ? value * (2 + stage) / 2 : value * 2 / (2 - stage);
    const ability = pokemon.ability.toLowerCase();
    if (key === 'speed' && ability === 'swift swim' && weather.name === 'rain') value *= 2;
    if (ability === 'protosynthesis' && weather.name === 'sun') {
        const eligible = ['attack', 'defense', 'special-attack', 'special-defense', 'speed'];
        const top = eligible.reduce((best, candidate) => pokemon.stats[candidate] > pokemon.stats[best] ? candidate : best, eligible[0]);
        if (key === top) value *= key === 'speed' ? 1.5 : 1.3;
    }
    if (key === 'speed' && pokemon.status === 'paralysis') value *= 0.5;
    return Math.max(1, Math.floor(value));
}

function firstAlive(team) { return team.findIndex(pokemon => pokemon.hp > 0); }
function activePlayer() { return playerTeam[playerActive]; }
function activeEnemy() { return enemyTeam[enemyActive]; }

function applyEntryAbility(pokemon, opponent) {
    pokemon.justEntered = true;
    const ability = pokemon.ability.toLowerCase();
    if (ability === 'intimidate' && opponent && opponent.hp > 0) {
        opponent.boosts.attack = Math.max(-6, opponent.boosts.attack - 1);
        addLog(`${Poke.displayName(pokemon.name)} intimida al rival: baja su Ataque.`);
    }
    if (ability === 'snow warning') {
        weather = { name: 'snow', turns: 5 };
        addLog(`${Poke.displayName(pokemon.name)} provoca nieve.`);
    }
}

function ensureActive(side) {
    const team = side === 'player' ? playerTeam : enemyTeam;
    const current = side === 'player' ? playerActive : enemyActive;
    if (team[current]?.hp > 0) return false;
    const next = firstAlive(team);
    if (next < 0) return false;
    if (side === 'player') playerActive = next; else enemyActive = next;
    const pokemon = team[next];
    const opponent = side === 'player' ? activeEnemy() : activePlayer();
    addLog(`${side === 'player' ? 'Entras con' : 'La IA envía a'} ${Poke.displayName(pokemon.name)}.`);
    applyEntryAbility(pokemon, opponent);
    return true;
}

function effectivenessLabel(value) {
    if (value === 0) return 'No afecta';
    if (value > 1) return '¡Es supereficaz!';
    if (value < 1) return 'No es muy eficaz…';
    return '';
}

async function typeEffectiveness(attackType, defenderTypes) {
    if (!attackType || !defenderTypes?.length) return 1;
    const data = await Poke.getType(attackType);
    let multiplier = 1;
    const relations = data.damage_relations;
    defenderTypes.forEach(defType => {
        if (relations.double_damage_to.some(item => item.name === defType)) multiplier *= 2;
        if (relations.half_damage_to.some(item => item.name === defType)) multiplier *= 0.5;
        if (relations.no_damage_to.some(item => item.name === defType)) multiplier *= 0;
    });
    return multiplier;
}

function stageBoost(pokemon, key, amount) {
    pokemon.boosts[key] = Math.max(-6, Math.min(6, (pokemon.boosts[key] || 0) + amount));
}

function heal(pokemon, amount) {
    const before = pokemon.hp;
    pokemon.hp = Math.min(pokemon.maxHp, pokemon.hp + Math.max(1, Math.floor(amount)));
    return pokemon.hp - before;
}

function applyStatus(target, status) {
    if (target.status || target.hp <= 0) return false;
    target.status = status;
    if (status === 'toxic') target.toxicCount = 1;
    if (target.ability.toLowerCase() === 'synchronize' && ['burn', 'poison', 'paralysis'].includes(status)) {
        const source = sideOf(target) === 'player' ? activeEnemy() : activePlayer();
        if (source && !source.status) source.status = status;
    }
    return true;
}

function sideOf(pokemon) {
    return playerTeam.includes(pokemon) ? 'player' : 'enemy';
}

function getStageValue(pokemon, statKey) {
    const stage = pokemon.boosts[statKey] || 0;
    return stage >= 0 ? (2 + stage) / 2 : 2 / (2 - stage);
}

function getMovePower(attacker, move) {
    if (move.name === 'reversal') {
        const ratio = attacker.hp / attacker.maxHp;
        if (ratio >= 0.6875) return 20;
        if (ratio >= 0.35) return 40;
        if (ratio >= 0.2) return 80;
        if (ratio >= 0.1) return 100;
        if (ratio >= 0.04) return 150;
        return 200;
    }
    if (move.name === 'stored-power') {
        const totalBoosts = Object.values(attacker.boosts).reduce((sum, value) => sum + Math.max(0, value), 0);
        return 20 + totalBoosts * 20;
    }
    return move.power || 0;
}

async function calculateDamage(attacker, defender, move) {
    let effectiveness = await typeEffectiveness(move.type, defender.currentTypes);
    const defenderAbility = defender.ability.toLowerCase();
    const attackerAbility = attacker.ability.toLowerCase();
    if (defenderAbility === 'levitate' && move.type === 'ground') effectiveness = 0;
    if (defenderAbility === 'lightning rod' && move.type === 'electric') {
        effectiveness = 0;
        stageBoost(defender, 'special-attack', 1);
        addLog(`${Poke.displayName(defender.name)} atrae el ataque eléctrico y aumenta su At. Esp.`);
    }
    if (effectiveness === 0) return { damage: 0, effectiveness };
    const physical = move.category === 'physical';
    const attackKey = physical ? 'attack' : 'special-attack';
    const defenseKey = physical ? 'defense' : 'special-defense';
    let attack = effectiveStat(attacker, attackKey);
    const defense = effectiveStat(defender, defenseKey);
    let power = getMovePower(attacker, move);
    if (!power) return { damage: 0, effectiveness };

    if (attackerAbility === 'sheer force' && move.effectChance > 0) power *= 1.3;
    if (attackerAbility === 'iron fist' && /punch|drain-punch/.test(move.name)) power *= 1.2;
    if (attackerAbility === 'dragon\'s maw' && move.type === 'dragon') power *= 1.5;
    if (attackerAbility === 'overgrow' && move.type === 'grass' && attacker.hp <= attacker.maxHp / 3) power *= 1.5;
    if (defenderAbility === 'thick fat' && ['fire', 'ice'].includes(move.type)) effectiveness *= 0.5;
    if (weather.name === 'rain') {
        if (move.type === 'water') power *= 1.5;
        if (move.type === 'fire') power *= 0.5;
    }
    if (weather.name === 'sun') {
        if (move.type === 'fire') power *= 1.5;
        if (move.type === 'water') power *= 0.5;
    }

    let stab = attacker.currentTypes.includes(move.type) ? 1.5 : 1;
    if (attackerAbility === 'adaptability' && stab > 1) stab = 2;
    if (attackerAbility === 'libero') {
        attacker.currentTypes = [move.type];
        stab = 1.5;
    }

    if (physical && move.name === 'body-press') attack = effectiveStat(attacker, 'defense');
    let damage = Math.floor(Math.floor((2 * attacker.level / 5 + 2) * power * attack / Math.max(1, defense)) / 50) + 2;
    damage = Math.floor(damage * stab * effectiveness * (0.85 + Math.random() * 0.15));
    if (Math.random() < 1 / 24) {
        damage = Math.floor(damage * 1.5);
        addLog('¡Golpe crítico!');
    }
    if (sideOf(defender) === 'player' ? playerVeil > 0 : enemyVeil > 0) damage = Math.floor(damage * 0.67);
    return { damage: Math.max(1, damage), effectiveness };
}

function applyStatusMove(user, target, move, side) {
    const name = move.name;
    if (name === 'protect') {
        user.protected = true;
        addLog(`${Poke.displayName(user.name)} se protege.`);
    } else if (name === 'swords-dance') {
        stageBoost(user, 'attack', 2);
        addLog(`¡El Ataque de ${Poke.displayName(user.name)} aumenta mucho!`);
    } else if (name === 'calm-mind') {
        stageBoost(user, 'special-attack', 1); stageBoost(user, 'special-defense', 1);
        addLog(`${Poke.displayName(user.name)} concentra su mente y sube At. Esp. y Def. Esp.`);
    } else if (name === 'shell-smash') {
        stageBoost(user, 'attack', 2); stageBoost(user, 'special-attack', 2); stageBoost(user, 'speed', 2);
        stageBoost(user, 'defense', -1); stageBoost(user, 'special-defense', -1);
        addLog(`${Poke.displayName(user.name)} rompe su caparazón y aumenta su ofensiva y Velocidad.`);
    } else if (name === 'dragon-dance') {
        stageBoost(user, 'attack', 1); stageBoost(user, 'speed', 1);
        addLog(`${Poke.displayName(user.name)} usa Danza Dragón: suben Ataque y Velocidad.`);
    } else if (name === 'curse') {
        stageBoost(user, 'attack', 1); stageBoost(user, 'defense', 1); stageBoost(user, 'speed', -1);
        addLog(`${Poke.displayName(user.name)} usa Maldición: suben Ataque y Defensa, baja Velocidad.`);
    } else if (name === 'milk-drink' || name === 'roost') {
        const restored = heal(user, user.maxHp / 2);
        addLog(`${Poke.displayName(user.name)} recupera ${restored} PS.`);
    } else if (name === 'rain-dance') {
        weather = { name: 'rain', turns: 5 };
        addLog('Comienza a llover.');
    } else if (name === 'sunny-day') {
        weather = { name: 'sun', turns: 5 };
        addLog('El sol se intensifica.');
    } else if (name === 'aurora-veil') {
        if (side === 'player') playerVeil = 5; else enemyVeil = 5;
        addLog(`${Poke.displayName(user.name)} crea un Velo Aurora para reducir el daño recibido.`);
    } else if (name === 'toxic' || name === 'thunder-wave') {
        const condition = name === 'toxic' ? 'toxic' : 'paralysis';
        if (applyStatus(target, condition)) addLog(`${Poke.displayName(target.name)} queda ${condition === 'toxic' ? 'gravemente envenenado' : 'paralizado'}.`);
        else addLog('Pero no tuvo efecto.');
    } else if (name === 'parting-shot') {
        stageBoost(target, 'attack', -1); stageBoost(target, 'special-attack', -1);
        addLog(`${Poke.displayName(user.name)} baja el Ataque y el At. Esp. del rival.`);
    } else {
        addLog(`${Poke.displayName(user.name)} usa ${Poke.displayName(name)}, pero su efecto se simplifica en esta versión.`);
    }
}

async function useMove(attacker, defender, move, side) {
    if (!attacker || attacker.hp <= 0 || !move || move.currentPP <= 0) return;
    move.currentPP--;
    if (attacker.flinched) {
        attacker.flinched = false;
        addLog(`${Poke.displayName(attacker.name)} retrocede y pierde su turno.`);
        return;
    }
    if (attacker.status === 'paralysis' && Math.random() < 0.25) {
        addLog(`${Poke.displayName(attacker.name)} está paralizado y no puede moverse.`);
        return;
    }
    if (move.name === 'fake-out' && !attacker.justEntered) {
        addLog('Sorpresa falla porque no es el primer turno de ese Pokémon.');
        return;
    }
    attacker.justEntered = false;
    attacker.usedFirstTurn = true;
    const accuracy = move.name === 'blizzard' && weather.name === 'snow' ? 100 : (move.accuracy ?? 100);
    if (Math.random() * 100 >= accuracy) {
        addLog(`${Poke.displayName(attacker.name)} usa ${Poke.displayName(move.name)}, pero falla.`);
        return;
    }
    addLog(`${Poke.displayName(attacker.name)} usa ${Poke.displayName(move.name)}.`);
    if (move.category === 'status') {
        applyStatusMove(attacker, defender, move, side);
        return;
    }
    if (defender.protected) {
        addLog(`${Poke.displayName(defender.name)} bloquea el movimiento con Protección.`);
        return;
    }
    const result = await calculateDamage(attacker, defender, move);
    if (result.effectiveness === 0) {
        addLog('No afecta al Pokémon rival.');
        return;
    }
    let damage = Math.min(defender.hp, result.damage);
    if (defender.ability.toLowerCase() === 'sturdy' && defender.hp === defender.maxHp && damage >= defender.hp) damage = defender.hp - 1;
    defender.hp = Math.max(0, defender.hp - damage);
    addLog(`Inflige ${damage} PS de daño. ${effectivenessLabel(result.effectiveness)}`.trim());
    if (defender.ability.toLowerCase() === 'weak armor' && move.category === 'physical' && defender.hp > 0) {
        stageBoost(defender, 'defense', -1); stageBoost(defender, 'speed', 2);
        addLog(`${Poke.displayName(defender.name)} activa Armadura Frágil.`);
    }
    if (move.name === 'drain-punch' && attacker.hp > 0) {
        const restored = heal(attacker, damage / 2);
        if (restored) addLog(`${Poke.displayName(attacker.name)} recupera ${restored} PS.`);
    }
    if (['double-edge', 'wave-crash', 'flare-blitz', 'brave-bird', 'volt-tackle'].includes(move.name) && attacker.ability.toLowerCase() !== 'rock head') {
        const recoil = Math.max(1, Math.floor(damage / 3));
        attacker.hp = Math.max(0, attacker.hp - recoil);
        addLog(`${Poke.displayName(attacker.name)} recibe ${recoil} PS de daño de retroceso.`);
    }
    if (['overheat', 'draco-meteor'].includes(move.name)) {
        stageBoost(attacker, 'special-attack', -2);
        addLog(`Baja mucho el At. Esp. de ${Poke.displayName(attacker.name)}.`);
    }
    if (attacker.hp > 0 && defender.ability.toLowerCase() === 'flame body' && ['double-edge', 'aqua-jet', 'wave-crash', 'liquidation', 'crunch', 'giga-impact', 'brave-bird', 'leaf-blade', 'drain-punch', 'fire-punch', 'thunder-punch', 'fake-out', 'flare-blitz', 'darkest-lariat', 'high-jump-kick', 'volt-tackle', 'play-rough', 'iron-tail'].includes(move.name) && !attacker.status && Math.random() < 0.3) {
        if (applyStatus(attacker, 'burn')) addLog(`${Poke.displayName(attacker.name)} queda quemado por Cuerpo Llama.`);
    }
    if (defender.hp > 0 && attacker.ability.toLowerCase() !== 'sheer force') {
        const ailment = move.meta?.ailment?.name;
        const chance = move.meta?.ailment_chance || 0;
        if (ailment && ailment !== 'none' && chance > 0 && Math.random() * 100 < chance && ['burn', 'poison', 'paralysis'].includes(ailment) && applyStatus(defender, ailment)) {
            addLog(`${Poke.displayName(defender.name)} queda ${ailment === 'burn' ? 'quemado' : ailment === 'poison' ? 'envenenado' : 'paralizado'}.`);
        }
        const flinchChance = move.meta?.flinch_chance || 0;
        const stenchChance = attacker.ability.toLowerCase() === 'stench' ? 10 : 0;
        if (defender.hp > 0 && (Math.random() * 100 < flinchChance || Math.random() * 100 < stenchChance)) defender.flinched = true;
    }
    if (move.name === 'explosion') attacker.hp = 0;
    if (defender.hp <= 0) addLog(`¡${Poke.displayName(defender.name)} se debilitó!`);
    if (attacker.hp <= 0) addLog(`¡${Poke.displayName(attacker.name)} también se debilitó!`);
}

function processEndTurn() {
    [activePlayer(), activeEnemy()].filter(Boolean).forEach(pokemon => {
        if (pokemon.hp <= 0) return;
        if (pokemon.status === 'burn' || pokemon.status === 'poison') {
            const damage = Math.max(1, Math.floor(pokemon.maxHp / 8));
            pokemon.hp = Math.max(0, pokemon.hp - damage);
            addLog(`${Poke.displayName(pokemon.name)} pierde ${damage} PS por ${pokemon.status === 'burn' ? 'quemadura' : 'veneno'}.`);
        } else if (pokemon.status === 'toxic') {
            const damage = Math.max(1, Math.floor(pokemon.maxHp * pokemon.toxicCount / 16));
            pokemon.hp = Math.max(0, pokemon.hp - damage);
            pokemon.toxicCount++;
            addLog(`${Poke.displayName(pokemon.name)} pierde ${damage} PS por veneno grave.`);
        }
        if (pokemon.ability.toLowerCase() === 'speed boost' && pokemon.hp > 0) {
            stageBoost(pokemon, 'speed', 1);
            addLog(`Impulso aumenta la Velocidad de ${Poke.displayName(pokemon.name)}.`);
        }
        pokemon.protected = false;
    });
    if (weather.turns > 0) {
        weather.turns--;
        if (weather.turns === 0) weather = { name: 'normal', turns: 0 };
    }
    if (playerVeil > 0) playerVeil--;
    if (enemyVeil > 0) enemyVeil--;
}

async function chooseAIMove() {
    const attacker = activeEnemy();
    const defender = activePlayer();
    const usable = attacker.moves.filter(move => move.currentPP > 0);
    if (!usable.length) return attacker.moves[0];
    const scored = await Promise.all(usable.map(async move => {
        if (move.category === 'status' || !getMovePower(attacker, move)) {
            let score = 12;
            if (['milk-drink', 'roost'].includes(move.name) && attacker.hp < attacker.maxHp * 0.55) score = 65;
            if (['swords-dance', 'dragon-dance', 'shell-smash', 'calm-mind'].includes(move.name) && attacker.boosts.attack < 1) score = 25;
            return { move, score };
        }
        const effectiveness = await typeEffectiveness(move.type, defender.currentTypes);
        return { move, score: getMovePower(attacker, move) * effectiveness * (move.accuracy || 100) / 100 };
    }));
    scored.sort((a, b) => b.score - a.score);
    const top = scored.slice(0, Math.min(2, scored.length));
    return top[Math.floor(Math.random() * top.length)].move;
}

function updateFaintedActives() {
    ensureActive('player');
    ensureActive('enemy');
    return firstAlive(playerTeam) < 0 || firstAlive(enemyTeam) < 0;
}

function createHpBar(pokemon) {
    const wrapper = document.createElement('div');
    wrapper.className = 'hp-track';
    const fill = document.createElement('span');
    fill.className = 'hp-fill';
    const percent = Math.max(0, pokemon.hp / pokemon.maxHp * 100);
    fill.style.width = `${percent}%`;
    if (percent <= 20) fill.classList.add('low');
    else if (percent <= 50) fill.classList.add('medium');
    wrapper.append(fill);
    return wrapper;
}

function renderFighter(container, pokemon, isEnemy) {
    container.replaceChildren();
    const top = document.createElement('div');
    top.className = 'fighter-heading';
    const name = document.createElement('strong');
    name.textContent = `${Poke.displayName(pokemon.name)}${pokemon.gender ? ` (${pokemon.gender})` : ''}`;
    const level = document.createElement('span');
    level.textContent = `Nv. ${pokemon.level}`;
    top.append(name, level);
    const hpText = document.createElement('small');
    hpText.textContent = `PS ${pokemon.hp} / ${pokemon.maxHp}${pokemon.status ? ` · ${pokemon.status}` : ''}`;
    const image = document.createElement('img');
    const battleSprite = isEnemy
        ? (pokemon.pokemon.frontSprite || pokemon.pokemon.sprite)
        : (pokemon.pokemon.backSprite || pokemon.pokemon.sprite);
    image.src = battleSprite || '';
    image.alt = `${Poke.displayName(pokemon.name)}${isEnemy ? ', vista frontal' : ', vista desde atrás'}`;
    image.className = `fighter-sprite ${isEnemy ? 'sprite-front' : 'sprite-back'}`;
    const ability = document.createElement('small');
    ability.textContent = `Habilidad: ${pokemon.ability}`;
    container.append(top, hpText, createHpBar(pokemon), image, ability);
    const types = document.createElement('div');
    types.className = 'types fighter-types';
    pokemon.currentTypes.forEach(type => {
        const badge = document.createElement('span');
        badge.className = `type type-${type}`;
        badge.textContent = Poke.typeNames[type] || type;
        types.append(badge);
    });
    container.append(types);
}

function renderTeamMini(container, team, activeIndex) {
    container.replaceChildren();
    team.forEach((pokemon, index) => {
        const item = document.createElement('span');
        item.className = `team-dot${pokemon.hp <= 0 ? ' fainted' : ''}${index === activeIndex ? ' active' : ''}`;
        item.title = `${Poke.displayName(pokemon.name)}: ${pokemon.hp}/${pokemon.maxHp} PS`;
        item.textContent = pokemon.hp > 0 ? '●' : '×';
        container.append(item);
    });
}

function renderBattle() {
    if (!playerTeam.length || !enemyTeam.length) return;
    renderFighter(document.getElementById('enemyFighter'), activeEnemy(), true);
    renderFighter(document.getElementById('playerFighter'), activePlayer(), false);
    turnNumber.textContent = `Turno ${turn}`;
    weatherLabel.textContent = `Clima: ${weather.name === 'normal' ? 'normal' : weather.name === 'rain' ? 'lluvia' : weather.name === 'sun' ? 'sol' : 'nieve'}`;

    moveButtons.replaceChildren();
    activePlayer().moves.forEach(move => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `move-button type-${move.type}`;
        button.disabled = busy || finished || move.currentPP <= 0 || activePlayer().hp <= 0;
        button.title = `Movimiento de tipo ${Poke.typeNames[move.type] || move.type}`;
        const name = document.createElement('strong');
        name.textContent = Poke.displayName(move.name);
        const detail = document.createElement('small');
        detail.textContent = `${Poke.typeNames[move.type] || move.type} · ${move.category === 'physical' ? 'Físico' : move.category === 'special' ? 'Especial' : 'Estado'} · PP ${move.currentPP}/${move.pp}`;
        button.append(name, detail);
        button.addEventListener('click', () => {
            if (busy || finished || button.disabled) return;
            // Feedback visual de un segundo antes de ejecutar el turno.
            busy = true;
            button.classList.add('is-pressed');
            document.querySelectorAll('.battle-controls button').forEach(control => {
                control.disabled = true;
            });
            window.setTimeout(() => {
                busy = false;
                performTurn({ type: 'move', move });
            }, 950);
        });
        moveButtons.append(button);
    });

    switchButtons.replaceChildren();
    playerTeam.forEach((pokemon, index) => {
        if (index === playerActive) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'switch-button';
        button.disabled = busy || finished || pokemon.hp <= 0;
        button.textContent = `${Poke.displayName(pokemon.name)} · ${pokemon.hp}/${pokemon.maxHp} PS`;
        button.addEventListener('click', () => performTurn({ type: 'switch', index }));
        switchButtons.append(button);
    });

    renderTeamMini(document.getElementById('playerTeamMini'), playerTeam, playerActive);
    renderTeamMini(document.getElementById('enemyTeamMini'), enemyTeam, enemyActive);
    document.getElementById('newBattle').hidden = !finished;
    document.querySelectorAll('.battle-controls button').forEach(button => { button.disabled = busy || finished || button.disabled; });
}

function finishBattle() {
    finished = true;
    busy = false;
    const playerAlive = firstAlive(playerTeam) >= 0;
    const enemyAlive = firstAlive(enemyTeam) >= 0;
    const playerWon = playerAlive && !enemyAlive;
    const draw = !playerAlive && !enemyAlive;
    Poke.status(battleStatus, draw ? 'El combate terminó en empate.' : playerWon ? '¡Victoria! Has derrotado al equipo rival.' : 'Derrota. La IA ganó el combate.', playerWon ? 'success' : 'error');
    addLog(draw ? 'Fin del combate: empate.' : playerWon ? 'Fin del combate: ¡ganaste!' : 'Fin del combate: ganó la IA.');
    renderBattle();
}

async function performTurn(action) {
    if (busy || finished) return;
    busy = true;
    renderBattle();
    try {
        const aiMove = await chooseAIMove();
        if (action.type === 'switch') {
            const previous = activePlayer();
            playerActive = action.index;
            addLog(`Retiras a ${Poke.displayName(previous.name)} y envías a ${Poke.displayName(activePlayer().name)}.`);
            applyEntryAbility(activePlayer(), activeEnemy());
            if (activePlayer().ability.toLowerCase() === 'snow warning') weather = { name: 'snow', turns: 5 };
            await useMove(activeEnemy(), activePlayer(), aiMove, 'enemy');
        } else {
            const playerMove = action.move;
            const playerFirst = playerMove.priority > aiMove.priority ||
                (playerMove.priority === aiMove.priority && effectiveStat(activePlayer(), 'speed') >= effectiveStat(activeEnemy(), 'speed'));
            const actions = playerFirst
                ? [{ side: 'player', move: playerMove }, { side: 'enemy', move: aiMove }]
                : [{ side: 'enemy', move: aiMove }, { side: 'player', move: playerMove }];
            for (const turnAction of actions) {
                if (firstAlive(playerTeam) < 0 || firstAlive(enemyTeam) < 0) break;
                if (turnAction.side === 'player') {
                    if (activePlayer().hp > 0) await useMove(activePlayer(), activeEnemy(), turnAction.move, 'player');
                } else if (activeEnemy().hp > 0) {
                    await useMove(activeEnemy(), activePlayer(), turnAction.move, 'enemy');
                }
            }
        }
        processEndTurn();
        const ended = updateFaintedActives();
        if (ended) {
            finishBattle();
            return;
        }
        turn++;
        Poke.status(battleStatus, 'Elige el siguiente movimiento o cambia de Pokémon.');
    } catch (error) {
        Poke.status(battleStatus, `Se produjo un problema en el turno: ${error.message}`, 'error');
    } finally {
        busy = false;
        if (!finished) renderBattle();
    }
}

function startBattle() {
    if (selectedNames.size !== 3) return;
    playerTeam = options.filter(pokemon => selectedNames.has(pokemon.name));
    enemyTeam = options.filter(pokemon => !selectedNames.has(pokemon.name));
    playerActive = 0;
    enemyActive = 0;
    turn = 1;
    busy = false;
    finished = false;
    weather = { name: 'normal', turns: 0 };
    playerVeil = enemyVeil = 0;
    logs = [];
    setup.hidden = true;
    arena.hidden = false;
    Poke.status(battleStatus, '¡Comienza el combate! Elige un movimiento.');
    addLog(`Tu equipo: ${playerTeam.map(p => Poke.displayName(p.name)).join(', ')}.`);
    addLog(`Equipo rival: ${enemyTeam.map(p => Poke.displayName(p.name)).join(', ')}.`);
    applyEntryAbility(activePlayer(), activeEnemy());
    applyEntryAbility(activeEnemy(), activePlayer());
    renderBattle();
}

startButton.addEventListener('click', startBattle);
document.getElementById('newBattle').addEventListener('click', () => {
    arena.hidden = true;
    setup.hidden = false;
    newDraft();
});
newDraft();
