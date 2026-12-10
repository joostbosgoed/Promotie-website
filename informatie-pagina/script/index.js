const eindDatum = new Date("2027-03-01T00:00:00").getTime();

const timer = setInterval(() => {
    const nu = new Date().getTime();
    const verschil = eindDatum - nu;

    if (verschil <= 0) {
        clearInterval(timer);
        document.getElementById("countdown").textContent = "U kunt het spel spelen";
        return;
    }
    
    
    const dagen = Math.floor(verschil / (1000 * 60 * 60 * 24));
    const uren = Math.floor((verschil % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minuten = Math.floor((verschil % (1000 * 60 * 60)) / (1000 * 60));
    const seconden = Math.floor((verschil % (1000 * 60)) / 1000);

    document.getElementById("countdown").textContent = `${dagen}d ${uren}u ${minuten}m ${seconden}s`;
    document.getElementById("countdown").style.color = "black";
}, 1000);