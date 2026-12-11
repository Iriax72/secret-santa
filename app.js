// Références DOM
const setup_div = document.querySelector('div#setup');
const attributions_div = document.querySelector('div#attributions');

const participants_nb_select = document.querySelector('select#participants-nb');
const participants_names_div = document.querySelector('div#participants-names');
const participants_names = [];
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

// Event Listener
participants_nb_select.addEventListener('change', renderParticipantsInputs);
renderParticipantsInputs();

go_btn.addEventListener('click', () => {
    const nameInputs = participants_names_div.querySelectorAll('input');

    if (
        nameInputs.length === Number(participants_nb_select.value)
        && [...nameInputs].every(input => input.value.trim() !== '')
    ) {
        setup_div.classList.add('hidden');
        attributions_div.classList.remove('hidden');
    }
})