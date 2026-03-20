let stopcolor;

const randomColor = function () {
    const hex = '0123456789ABCDEF';
    let color = '#';

    for (let i = 0; i < 6; i++) {
        color += hex[Math.floor(Math.random() * 16)];
    }

    return color;
};

function changecolor() {
    document.body.style.backgroundColor = randomColor();
}

document.getElementById('start').addEventListener("click", function () {
    if (!stopcolor) {
        stopcolor = setInterval(changecolor, 1000);
    }
});

document.getElementById('stop').addEventListener("click", function () {
    clearInterval(stopcolor);
    stopcolor = null;
});