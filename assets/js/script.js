const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');   

const relogio = setInterval(function time() {

    if (horas.textContent < 10) {
        horas.textContent = "0" + horas.textContent;
    }
    if (minutos.textContent < 10) {
        minutos.textContent = "0" + minutos.textContent;
    }   

    if (segundos.textContent < 10) {    
        segundos.textContent = "0" + segundos.textContent;
    }    

    let dateToday = new Date();
    let hr = dateToday.getHours();
    let min = dateToday.getMinutes();
    let sec = dateToday.getSeconds();   

    horas.textContent = hr;
    minutos.textContent = min;
    segundos.textContent = sec;
}) 