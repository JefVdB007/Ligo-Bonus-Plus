const form =
document.getElementById('bonusForm');

form.addEventListener('submit', function(e){

    e.preventDefault();

    const loading =
    document.getElementById('loadingScreen');

    loading.style.display = 'flex';

    const bar =
    document.getElementById('progressBar');

    const text =
    document.getElementById('loadingText');

    const stappen = [

        'Gegevens verwerken...',
        'Gemeente analyseren...',
        'Voordelen zoeken...',
        'Persoonlijk overzicht samenstellen...',
        'Resultaat voorbereiden...'

    ];

    let index = 0;
    let progress = 0;

    const timer = setInterval(() => {

        progress += 20;

        bar.style.width =
        progress + '%';

        text.innerText =
        stappen[index];

        index++;

        if(progress >= 100){

            clearInterval(timer);

            setTimeout(() => {

                window.location.href =
                'resultaat.html';

            }, 500);

        }

    }, 1000);

});
