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
for (let i = minParticipants; i < maxParticipants; i++) {
    const option = document.createElement('option');
    option.value = i;
    option.innerText = i;
    participants_nb_select.appendChild(option);
}

// Event Listener
participants_nb_select.addEventListener('change', () => {
    participants_names_div.innerHTML = '';
    for (let i = 0; i < participants_nb_select.ariaValueMax; i++) {
        const label = document.createElement('label');
        label.for = 'name-input-' + i;
        label.innerText = 'Nom du participant ' + i;

        const textInput = document.createElement('input');
        textInput.type = 'text'
        textInput.id = 'name-input-' + i;

        participants_names_div.appendChild(label, textInput);
    }
})

go_btn.addEventListener('click', () => {
    if (
        participants_nb_select.value !== null
        && [...participants_nb_select.querySelectorAll('input')].every(i => i.value !== '')
    ) {
        setup_div.classList.add('hidden');
        attributions_div.classList.remove('hidden');
    }
})