
const gmailInput = document.querySelector('#gmail_input')
const gmailButton = document.querySelector('#gmail_button')
const gmailResult = document.querySelector('#gmail_result')

// [буквы/цифры/точки/тире] @ [буквы/цифры] . [2-4 буквы]
const regExp = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/

gmailButton.addEventListener('click', () => {
    const value = gmailInput.value 

    if (regExp.test(value)) {       
        gmailResult.innerHTML = 'Все верно.'
        gmailResult.style.color = 'green'
    } else {
        gmailResult.innerHTML = 'Почта указана не верно. Попробуйте еще раз'
        gmailResult.style.color = 'red'
    }
})

//квадрат крутится

// Находим красный квадрат
const child = document.querySelector('.child_block');

let angle = 0; // начальный угол
const radius = 100; // радиус круга (можно менять)
const speed = 0.05; // скорость вращения

function moveInCircle() {
    angle += speed;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    child.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(moveInCircle);
}

// Запуск анимации
moveInCircle();


//timer

let minutes = 0;
let seconds = 0;
let mlSeconds = 0;

let interval;
let running = false;

const minutesS = document.getElementById("minutesS");
const secondsS = document.getElementById("secondsS");
const mlSecondsS = document.getElementById("ml-secondsS");

document.getElementById("start").addEventListener("click", () => {
    if (!running) {
        running = true;
        interval = setInterval(startTimer, 10); // 10мс = 100 раз в сек
    }
});

document.getElementById("stop").addEventListener("click", () => {
    running = false;
    clearInterval(interval);
});

document.getElementById("reset").addEventListener("click", () => {
    running = false;
    clearInterval(interval);

    minutes = 0;
    seconds = 0;
    mlSeconds = 0;

    updateDisplay();
});

function startTimer() {
    mlSeconds++;

    if (mlSeconds === 100) {
        mlSeconds = 0;
        seconds++;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    updateDisplay();
}

function updateDisplay() {
    minutesS.textContent = minutes.toString().padStart(2, "0");
    secondsS.textContent = seconds.toString().padStart(2, "0");
    mlSecondsS.textContent = mlSeconds.toString().padStart(2, "0");
}


