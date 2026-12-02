/* Banco fijo de 45 preguntas. Cada partida utiliza cinco en orden aleatorio. */
const questionBank = [
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Disfraz (Disguise)?', answer: 'mimikyu', explanation: 'Disfraz es la habilidad característica de Mimikyu.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Superguarda (Wonder Guard)?', answer: 'shedinja', explanation: 'Shedinja tiene Superguarda como habilidad.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Tragamisil (Gulp Missile)?', answer: 'cramorant', explanation: 'Tragamisil es la habilidad característica de Cramorant.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Agrupamiento (Power Construct)?', answer: 'zygarde', explanation: 'Zygarde puede cambiar a su forma completa gracias a Agrupamiento.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Cambio Táctico (Stance Change)?', answer: 'aegislash', explanation: 'Aegislash cambia entre sus formas Escudo y Filo con Cambio Táctico.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Banco (Schooling)?', answer: 'wishiwashi', explanation: 'Wishiwashi puede agruparse en su forma Banco.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Sistema Alfa (RKS System)?', answer: 'silvally', explanation: 'Sistema Alfa es la habilidad propia de Silvally.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Letargo Perenne (Comatose)?', answer: 'komala', explanation: 'Komala permanece en un estado de sueño por su habilidad Letargo Perenne.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Cara de Hielo (Ice Face)?', answer: 'eiscue', explanation: 'Eiscue utiliza Cara de Hielo para protegerse de ataques físicos.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Agujero Espacial (Hyperspace Hole)?', answer: 'hoopa', explanation: 'Agujero Espacial es un movimiento característico de Hoopa.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Robo Espectral (Spectral Thief)?', answer: 'marshadow', explanation: 'Robo Espectral es el movimiento característico de Marshadow.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Cañón Floral (Fleur Cannon)?', answer: 'magearna', explanation: 'Cañón Floral es el movimiento característico de Magearna.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento característico Canto Arcaico (Relic Song)?', answer: 'meloetta', explanation: 'Canto Arcaico es el movimiento característico de Meloetta.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Géiser Fotónico (Photon Geyser)?', answer: 'necrozma', explanation: 'Géiser Fotónico es el movimiento característico de Necrozma.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Fragor Escamas (Clanging Scales)?', answer: 'kommo-o', explanation: 'Fragor Escamas es un movimiento característico de Kommo-o.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Juicio (Judgment)?', answer: 'arceus', explanation: 'Juicio es el movimiento característico de Arceus.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Tecno Shock (Techno Blast)?', answer: 'genesect', explanation: 'Genesect cambia el tipo de Tecno Shock según el cartucho que lleve.' },
    { category: 'Movimiento', question: '¿A qué Pokémon pertenece el movimiento Puños Plasma (Plasma Fists)?', answer: 'zeraora', explanation: 'Puños Plasma es el movimiento característico de Zeraora.' },
    { category: 'Tamaño', question: '¿Qué Pokémon mide 0.1 m y pesa 0.1 kg, siendo el más ligero entre las especies básicas de la Pokédex?', answer: 'flabebe', explanation: 'Flabébé mide 0.1 m y pesa 0.1 kg. Otros Pokémon también miden 0.1 m, pero pesan más.' },
    { category: 'Tamaño · formas alternativas', question: 'Contando formas alternativas, ¿qué forma de Gimmighoul también mide 0.1 m y pesa 0.1 kg?', answer: 'gimmighoul-roaming', displayAnswer: 'Gimmighoul (forma andante)', explanation: 'La forma andante de Gimmighoul empata con Flabébé en altura y peso: 0.1 m y 0.1 kg.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad exclusiva Cuerpo Áureo (Good as Gold)?', answer: 'gholdengo', explanation: 'Gholdengo tiene Cuerpo Áureo, que lo protege de movimientos de estado dirigidos a él.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Cambio Heroico (Zero to Hero)?', answer: 'palafin', explanation: 'Palafin cambia a su forma Heroica después de salir del combate y volver a entrar.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Comandar (Commander)?', answer: 'tatsugiri', explanation: 'Tatsugiri puede meterse en la boca de Dondozo y activar el efecto de Comandar.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Latido Oricalco (Orichalcum Pulse)?', answer: 'koraidon', explanation: 'Koraidon activa el sol intenso al entrar al combate mediante Latido Oricalco.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Motor Hadrónico (Hadron Engine)?', answer: 'miraidon', explanation: 'Miraidon activa el campo eléctrico al entrar al combate mediante Motor Hadrónico.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Espada Debacle (Sword of Ruin)?', answer: 'chien-pao', explanation: 'Chien-Pao reduce la Defensa de los demás Pokémon con Espada Debacle.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Tablilla Debacle (Tablets of Ruin)?', answer: 'wo-chien', explanation: 'Wo-Chien reduce el Ataque de los demás Pokémon con Tablilla Debacle.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Caldero Debacle (Vessel of Ruin)?', answer: 'ting-lu', explanation: 'Ting-Lu reduce el Ataque Especial de los demás Pokémon con Caldero Debacle.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad Abalorio Debacle (Beads of Ruin)?', answer: 'chi-yu', explanation: 'Chi-Yu reduce la Defensa Especial de los demás Pokémon con Abalorio Debacle.' },
    { category: 'Habilidad', question: '¿Qué Pokémon tiene la habilidad General Supremo (Supreme Overlord)?', answer: 'kingambit', explanation: 'General Supremo aumenta la potencia de los movimientos de Kingambit cuando sus aliados han caído.' },
    { category: 'Tamaño', question: '¿Qué Pokémon mide 14.5 m de altura?', answer: 'wailord', explanation: 'Wailord mide 14.5 m de altura y es conocido por su enorme tamaño.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Geocontrol (Geomancy)?', answer: 'xerneas', explanation: 'Geocontrol es el movimiento característico de Xerneas.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Filo del Abismo (Precipice Blades)?', answer: 'groudon', explanation: 'Filo del Abismo es el movimiento característico de Groudon.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Pulso Primigenio (Origin Pulse)?', answer: 'kyogre', explanation: 'Pulso Primigenio es el movimiento característico de Kyogre.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Corte Vacío (Spacial Rend)?', answer: 'palkia', explanation: 'Corte Vacío es el movimiento característico de Palkia.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Distorsión (Roar of Time)?', answer: 'dialga', explanation: 'Distorsión es el movimiento característico de Dialga.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Fogonazo (Seed Flare)?', answer: 'shaymin', explanation: 'Fogonazo es el movimiento característico de Shaymin.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico V de Fuego (V-create)?', answer: 'victini', explanation: 'V de Fuego es un movimiento característico de Victini.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Llama Azul (Blue Flare)?', answer: 'reshiram', explanation: 'Llama Azul es el movimiento característico de Reshiram.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Ataque Fulgor (Bolt Strike)?', answer: 'zekrom', explanation: 'Ataque Fulgor es el movimiento característico de Zekrom.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Tajo Supremo (Behemoth Blade)?', answer: 'zacian', explanation: 'Tajo Supremo es el movimiento característico de Zacian en su forma Espada Suprema.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Embate Supremo (Behemoth Bash)?', answer: 'zamazenta', explanation: 'Embate Supremo es el movimiento característico de Zamazenta en su forma Escudo Supremo.' },
    { category: 'Movimiento', question: '¿Qué Pokémon tiene el movimiento característico Cañón Dinamax (Dynamax Cannon)?', answer: 'eternatus', explanation: 'Cañón Dinamax es un movimiento característico de Eternatus.' },
    { category: 'Movimiento', question: '¿Qué forma de Calyrex utiliza el movimiento característico Lanza Glacial (Glacial Lance)?', answer: 'calyrex-ice-rider', displayAnswer: 'Calyrex Jinete Glacial', explanation: 'Calyrex Jinete Glacial utiliza Lanza Glacial.' },
    { category: 'Movimiento', question: '¿Qué forma de Calyrex utiliza el movimiento característico Orbes Espectro (Astral Barrage)?', answer: 'calyrex-shadow-rider', displayAnswer: 'Calyrex Jinete Espectral', explanation: 'Calyrex Jinete Espectral utiliza Orbes Espectro.' }
];

const questionCounter = document.getElementById('questionCounter');
const quizScore = document.getElementById('quizScore');
const quizStatus = document.getElementById('quizStatus');
const quizQuestion = document.getElementById('quizQuestion');
const questionCategory = document.getElementById('questionCategory');
const questionText = document.getElementById('questionText');
const answerOptions = document.getElementById('answerOptions');
const answerFeedback = document.getElementById('answerFeedback');
const nextQuestion = document.getElementById('nextQuestion');
const restartQuiz = document.getElementById('restartQuiz');

let allPokemonNames = [];
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let answered = false;

function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
}

function labelFor(name) {
    const specialNames = {
        'gimmighoul-roaming': 'Gimmighoul (forma andante)',
        'calyrex-ice-rider': 'Calyrex Jinete Glacial',
        'calyrex-shadow-rider': 'Calyrex Jinete Espectral'
    };
    return specialNames[name] || Poke.displayName(name);
}

function makeOptions(question) {
    const distractors = shuffle(allPokemonNames.filter(name => name !== question.answer)).slice(0, 3);
    return shuffle([question.answer, ...distractors]);
}

function renderQuestion() {
    answered = false;
    const question = currentQuestions[currentIndex];
    questionCounter.textContent = `Pregunta ${currentIndex + 1} de 5`;
    questionCategory.textContent = question.category;
    questionText.textContent = question.question;
    answerFeedback.textContent = '';
    answerOptions.replaceChildren();
    makeOptions(question).forEach(optionName => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'quiz-option';
        button.textContent = labelFor(optionName);
        button.dataset.pokemon = optionName;
        button.addEventListener('click', () => chooseAnswer(optionName, button));
        answerOptions.append(button);
    });
    quizQuestion.hidden = false;
    nextQuestion.disabled = true;
    nextQuestion.hidden = false;
    restartQuiz.hidden = true;
    Poke.status(quizStatus, 'Selecciona una respuesta.');
}

function chooseAnswer(selected, selectedButton) {
    if (answered) return;
    answered = true;
    const question = currentQuestions[currentIndex];
    const correct = selected === question.answer;
    if (correct) score++;
    quizScore.textContent = score;

    [...answerOptions.children].forEach(button => {
        button.disabled = true;
        if (button.dataset.pokemon === question.answer) button.classList.add('is-correct');
    });
    if (!correct) selectedButton.classList.add('is-wrong');
    const answerName = question.displayAnswer || labelFor(question.answer);
    answerFeedback.textContent = `${correct ? '¡Correcto!' : `No es correcto. La respuesta era ${answerName}.`} ${question.explanation}`;
    answerFeedback.className = `answer-feedback ${correct ? 'is-correct' : 'is-wrong'}`;
    nextQuestion.disabled = false;
    nextQuestion.textContent = currentIndex === 4 ? 'Ver resultado' : 'Siguiente pregunta';
    Poke.status(quizStatus, correct ? 'Respuesta correcta.' : 'Respuesta incorrecta.', correct ? 'success' : 'error');
}

function showFinalResult() {
    quizQuestion.hidden = true;
    nextQuestion.hidden = true;
    restartQuiz.hidden = false;
    questionCounter.textContent = 'Partida terminada';
    Poke.status(quizStatus, `Obtuviste ${score} de 5 aciertos. ${score === 5 ? '¡Excelente conocimiento Pokémon!' : score >= 3 ? '¡Buen trabajo!' : 'Sigue practicando y vuelve a intentarlo.'}`, score >= 3 ? 'success' : '');
}

function next() {
    if (!answered) return;
    if (currentIndex >= 4) {
        showFinalResult();
        return;
    }
    currentIndex++;
    renderQuestion();
}

function startQuiz() {
    currentQuestions = shuffle(questionBank).slice(0, 5);
    currentIndex = 0;
    score = 0;
    quizScore.textContent = '0';
    renderQuestion();
}

async function initializeQuiz() {
    try {
        allPokemonNames = await Poke.getPokemonNames(2000);
        const neededAnswers = questionBank.map(question => question.answer);
        allPokemonNames = [...new Set([...allPokemonNames, ...neededAnswers])];
        startQuiz();
    } catch (error) {
        Poke.status(quizStatus, `${error.message} No se pudo preparar el quiz. Recarga la página para reintentar.`, 'error');
        questionCounter.textContent = 'Sin conexión';
    }
}

nextQuestion.addEventListener('click', next);
restartQuiz.addEventListener('click', startQuiz);
initializeQuiz();
