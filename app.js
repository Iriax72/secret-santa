// Références DOM
const setup_div = document.querySelector('div#setup');
const attributions_div = document.querySelector('div#attributions');

const participants_nb_select = document.querySelector('select#participants-nb');
const participants_names_div = document.querySelector('div#participants-names');
const go_btn = document.querySelector('button#go-btn');

// Constantes arbitraires
const minParticipants = 3;
const maxParticipants = 30;

// init
participants_nb_select.innerHTML = '';
for (let i = minParticipants; i <= maxParticipants; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.innerText = i;
    participants_nb_select.appendChild(option);
}
renderParticipantsInputs();

function renderParticipantsInputs() {
    participants_names_div.innerHTML = '';
    const participantsCount = Number(participants_nb_select.value);

    for (let i = 0; i < participantsCount; i++) {
        const label = document.createElement('label');
        label.htmlFor = 'name-input-' + i;
        label.innerText = 'Nom du participant ' + (i + 1);

        const textInput = document.createElement('input');
        textInput.type = 'text';
        textInput.id = 'name-input-' + i;

        participants_names_div.appendChild(label);
        participants_names_div.appendChild(textInput);
    }
}

function rdmChoice(l) {
    const rdmIndex = Math.floor(Math.random() * l.length);
    return l[rdmIndex];
}

function defineCibles(nameInputs) {
    const participants = [];
    for (let i = 0; i < nameInputs.length; i++) {
        participants.push(nameInputs[i].value.trim());
    }

    const cibles = {};
    const targets = [...participants];

    for (let attempt = 0; attempt < 1000; attempt++) {
        for (let i = targets.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [targets[i], targets[j]] = [targets[j], targets[i]];
        }

        if (participants.every((participant, i) => participant !== targets[i])) {
            participants.forEach((participant, i) => {
                cibles[participant] = targets[i];
            });
            return cibles;
        }
    }
    throw new Error('Impossible de créer les attributions.');
}

// Event Listener
participants_nb_select.addEventListener('change', renderParticipantsInputs);

go_btn.addEventListener('click', () => {
    const nameInputs = participants_names_div.querySelectorAll('input');

    if (!(nameInputs.length === Number(participants_nb_select.value))) {
        alert('Choisissez le nombre de prticipants');
        return;
    } 
    if (![...nameInputs].every(input => input.value.trim() !== '')) {
        alert('Remplissez le nom de chaque participant.');
        return;
    }
    const names = [...nameInputs].map(input => input.value.trim());
    if (new Set(names).size !== names.length) {
        alert('Chaque participant doit avoir un nom différent.');
        return;
    }
    setup_div.classList.add('hidden');
    attributions_div.classList.remove('hidden');

    const deleteBtn = attributions_div.querySelector('button#delete');
    attributions_div.innerHTML = '';

    const cibles = defineCibles(nameInputs);
    for (let i = 0; i < nameInputs.length; i++) {
        const card = document.createElement('div');
        const participant = nameInputs[i].value.trim();
        card.className = 'card';
        card.innerText = participant;
        card.addEventListener('click', () => {
            alert('Ta cible secrète est : ' + cibles[participant]);
            card.classList.add('revealed');
        });
        attributions_div.appendChild(card);
    }
    deleteBtn.addEventListener('click', () => {
        if (confirm("Avez-vous tous bien retenu votre cible aléatoire ? Si vous confirmez, les données seront effacées.")) {
            window.location.reload();
        }
    });
    attributions_div.appendChild(deleteBtn);
});