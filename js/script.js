const accordion = document.getElementsByClassName('container');

for (let i = 0; i < accordion.length; i++) {

    accordion[i].addEventListener('click', function () {

        // Alle anderen Stifte schliessen
        for (let j = 0; j < accordion.length; j++) {
            if (accordion[j] !== this) {
                accordion[j].classList.remove('active');
            }
        }

        // Angeclickten Stift öffnen oder schliessen
        this.classList.toggle('active');

    });

}