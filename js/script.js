const accordion = document.getElementsByClassName('content');
const labels = document.getElementsByClassName('label');

for (let i = 0; i < labels.length; i++) {

    labels[i].addEventListener('click', function () {

        // Alle anderen Stifte schliessen
        for (let j = 0; j < accordion.length; j++) {
            if (j !== i) {
                accordion[j].classList.remove('open');
            }
        }

        // Angeclickten Stift öffnen oder schliessen
        accordion[i].classList.toggle('open');

    });


}