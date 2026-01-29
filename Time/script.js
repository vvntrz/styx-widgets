function updateClock() {
    const now = new Date();
    
    const h = String(now.getHours()).padStart(2, '0');
    const m = String(now.getMinutes()).padStart(2, '0');
    
    document.querySelector('.hours').innerText = h;
    document.querySelector('.minutes').innerText = m;

    const options = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('en-US', options);
    document.getElementById('date').innerText = dateStr;
}

setInterval(updateClock, 1000);
updateClock();
