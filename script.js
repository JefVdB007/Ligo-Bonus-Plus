const form =
document.getElementById(
'bonusForm'
);

form.addEventListener(
'submit',
function(e){

e.preventDefault();

document
.getElementById(
'loadingScreen'
)
.style.display='flex';

const steps = [

'Gegevens verwerken...',
'Voordeelanalyse uitvoeren...',
'Kortingen zoeken...',
'Digitale voordelen vergelijken...',
'Persoonlijk overzicht opmaken...'

];

let index = 0;
let progress = 0;

const text =
document.getElementById(
'loadingText'
);

const bar =
document.getElementById(
'progressBar'
);

const timer =
setInterval(()=>{

progress += 20;

bar.style.width =
progress + '%';

text.innerText =
steps[index];

index++;

if(progress >= 100){

clearInterval(timer);

window.location.href =
'resultaat.html';

}

},900);

});
