let scr = 0;
let newVal = 0;
let timeint; 

function makebubble() {
    const parent = document.querySelector(".panelbottom");
    parent.innerHTML = "";
    for (let i = 0; i < 160; i++) {
        const div = document.createElement("div");
        div.classList.add("bubble");
        div.textContent = Math.floor(Math.random() * 10);
        parent.appendChild(div);
    }
}

function settime() {
    let timer = 20;
    document.querySelector("#tim").textContent = timer;

    timeint = setInterval(() => {
        if (timer > 0) {
            timer--;
            document.querySelector("#tim").textContent = timer;
        } else {
            clearInterval(timeint);
            document.querySelector(".panelbottom").innerHTML = `<h1>Game Over! Your Score is ${scr}</h1>`;
        }
    }, 1000);
}

function hitvall() {
    newVal = Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = newVal;
}

function scorewala() {
    scr += 10;
    document.querySelector("#getscr").textContent = scr;
}

document.querySelector(".panelbottom").addEventListener("click", function(dets) {
    if (!dets.target.classList.contains("bubble")) return;

    let clcbtm = Number(dets.target.textContent);

    if (clcbtm === newVal) {
        scorewala();
        makebubble();
        hitvall();
    } else {
        scr -= 5;
        document.querySelector("#getscr").textContent = scr;
        makebubble();
    }

    if (scr < 0) {
        clearInterval(timeint);
        document.querySelector("#tim").textContent = 0;
        document.querySelector(".panelbottom").innerHTML = `<h1>Game Over! You Lost! Try again</h1>`;
    }
});


makebubble();
settime();
hitvall();
