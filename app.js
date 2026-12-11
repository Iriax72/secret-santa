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
    const cibles = {};
    const participants = [];
    for (let i = 0; i < nameInputs.length; i++) {
        participants.push(nameInputs[i].value);
    }
    participants.forEach(participant => {
        cibles[participant] = rdmChoice(participants.filter(p => p !== participant));
    })
    return cibles;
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
    setup_div.classList.add('hidden');
    attributions_div.classList.remove('hidden');
    const cibles = defineCibles(nameInputs);
    for (i = 0; i < nameInputs.length; i++) {
        const card = document.createElement('div');
        card.innerText = nameInputs[i].value;
        card.addEventListener('click', () => {
            alert('Ta cible secrète est: ' + cibles[nameInputs[i].value]);
        });
        attributions_div.appendChild(card);
    }
});