//Проверка номера
const phoneInput = document.querySelector("#phone_input");
const phone_button = document.querySelector("#phone_button");
const phoneSpan = document.querySelector("#phone_result");

//+996552123321

const reqExp = /^\+996 [2579]\d{2} \d{2}-\d{2}-\d{2}$/

phone_button.addEventListener('click', ()=>{
    if(reqExp.test(phoneInput.value)){
        phoneSpan.innerHTML = "Этот номер существует";
        phoneSpan.style.color = 'green';
    }else{
        phoneSpan.innerHTML = "Этот номер не существует";
        phoneSpan.style.color = 'red';
    }
})

// TabSlider
const tabsContentCards = document.querySelectorAll('.tab_content_block');
const tabsItemsParents = document.querySelector('.tab_content_items');
const tabsItems = document.querySelectorAll('.tab_content_item');

// Функция скрывает все вкладки
const hideTabsContentCards = () => {
    tabsContentCards.forEach(tab => tab.style.display = 'none');
    tabsItems.forEach(item => item.classList.remove('tab_content_item_active'));
};

// Функция показывает нужную вкладку
const showTabsContentCards = (index = 0) => {
    tabsContentCards[index].style.display = 'block';
    tabsItems[index].classList.add('tab_content_item_active');
};

// Инициализация
hideTabsContentCards();
showTabsContentCards();

let currentIndex = 0;
let intervalID;

// Автослайдер
const startAutoSlider = () => {
    intervalID = setInterval(() => {
        hideTabsContentCards();
        showTabsContentCards(currentIndex);
        currentIndex = (currentIndex + 1) % tabsItems.length; // исправлено tabsItem → tabsItems
    }, 2000);
};

// Запуск слайдера
startAutoSlider();

// Обработчик кликов
tabsItemsParents.onclick = (event) => {
    clearInterval(intervalID); // исправлено clearIntervar → clearInterval

    if (event.target.classList.contains('tab_content_item')) {
        tabsItems.forEach((tabItem, index) => {
            if (event.target === tabItem) {
                hideTabsContentCards();
                showTabsContentCards(index);
                currentIndex = index;
                startAutoSlider();
            }
        });
    }
};


// converter
const somInput = document.querySelector("#som");
const usdInput = document.querySelector("#usd");
const eurInput = document.querySelector('#eur');

const converter = (element, target1, target2, currentType) => {
    element.addEventListener('input', async () => {
        try {
            const response = await fetch('../data/converter.json');
            if (!response.ok) throw new Error('Не удалось подключиться к файлу');
            const data = await response.json();

            const value = parseFloat(element.value);

        
            if (!element.value || isNaN(value)) {
                target1.value = '';
                target2.value = '';
                return;
            }

            switch (currentType) {
                case 'som':
                    target1.value = (value / data.usd).toFixed(2);
                    target2.value = (value / data.eur).toFixed(2);
                    break;
                case 'usd':
                    target1.value = (value * data.usd).toFixed(2);
                    target2.value = ((value * data.usd) / data.eur).toFixed(2);
                    break;
                case 'eur':
                    target1.value = (value * data.eur).toFixed(2);
                    target2.value = ((value * data.eur) / data.usd).toFixed(2);
                    break;
            }

        } catch (error) {
            console.error(error);
        }
    });
};

converter(somInput, usdInput, eurInput, 'som');
converter(usdInput, somInput, eurInput, 'usd');
converter(eurInput, somInput, usdInput, 'eur');


//weather
const cityNameInput = document.querySelector('.cityName');
const city = document.querySelector('.city');
const temp = document.querySelector('.temp');

const WEATHER_API = 'https://api.openweathermap.org/data/2.5/weather'; // используйте HTTPS
const API_KEY = '77faf079bcfb0d5bc83ddfc69b0c4f57';

cityNameInput.oninput = async (event) => {
    const cityName = event.target.value.trim();
    
    // Если поле пустое, очищаем данные
    if (!cityName) {
        city.innerHTML = 'Введите город';
        temp.innerHTML = '...';
        return;
    }

    try {
        const response = await fetch(`${WEATHER_API}?q=${cityName}&appid=${API_KEY}&units=metric&lang=ru`);
        
        if (!response.ok) {
            throw new Error(`Ошибка: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Проверяем, что город найден
        if (data.cod === 200) {
            city.innerHTML = data.name + ', ' + data.sys.country;
            temp.innerHTML = Math.round(data.main.temp) + "&deg;C";
        } else {
            city.innerHTML = 'Город не найден';
            temp.innerHTML = '...';
        }
        
    } catch(error) {
        console.error('Ошибка:', error);
        city.innerHTML = 'Ошибка загрузки';
        temp.innerHTML = '...';
    }
};



// card switcher

const btnPrev = document.querySelector('#btn-prev');
const btnNext = document.querySelector('#btn-next');
const card = document.querySelector('.card');

let cardsData = [];
let currentCardIndex = 0;

async function loadCards() {
    try {
        const response = await fetch('../data/cards.json');
        if (!response.ok) throw new Error('Не удалось загрузить JSON');
        cardsData = await response.json();
        showCard(currentCardIndex);
    } catch (error) {
        console.error('Ошибка при загрузке карточек:', error);
        card.innerHTML = '<p>Ошибка загрузки карточек</p>';
    }
}

function showCard(index) {
    const cardData = cardsData[index];
    card.innerHTML = `
        <img src="${cardData.img}" alt="${cardData.title}" style="width:150px; height:100px; object-fit:cover;">
        <p>${cardData.title}</p>
    `;
}

btnNext.addEventListener('click', () => {
    if (cardsData.length === 0) return;
    currentCardIndex = (currentCardIndex + 1) % cardsData.length;
    showCard(currentCardIndex);
});

btnPrev.addEventListener('click', () => {
    if (cardsData.length === 0) return;
    currentCardIndex = (currentCardIndex - 1 + cardsData.length) % cardsData.length;
    showCard(currentCardIndex);
});

loadCards();


// sendHW
const sendHwBtn = document.querySelector('#sendHwBtn');
const modal = document.querySelector('.modal');
const modalContent = document.querySelector('.modal_content');

// Данные, которые хотим показать
const userData = {
    fio: 'Тумар Бекболотова',
    study: 'Студент 3 курса, факультет: IT',
    project: 'сверстала сайт с использованием CSS'
};

sendHwBtn.addEventListener('click', (e) => {
    e.preventDefault(); // чтобы не переходила по ссылке
    modal.style.display = 'flex';

    // Добавляем данные внутрь формы
    modalContent.innerHTML = `
        <div class="modal_close">&times;</div>
        <h3>Ваше резюме </h3>
        <p><strong>ФИО:</strong> ${userData.fio}</p>
        <p><strong>Учеба:</strong> ${userData.study}</p>
        <p><strong>Проекты:</strong> ${userData.project}</p>
        <button class="btn btn_dark btn_min modal_close_btn">Закрыть</button>
    `;

    // Закрытие модалки
    const closeBtns = modalContent.querySelectorAll('.modal_close, .modal_close_btn');
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    });
});
