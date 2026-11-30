let currentSlide = 0;
const slides = document.querySelectorAll('.slide-img');
const dots = document.querySelectorAll('.dot');

function showSlide(index) {
    if (slides.length === 0) return;
    slides.forEach((s, i) => s.classList.toggle('active', i === index));
    dots.forEach((d, i) => d.classList.toggle('active', i === index));
    currentSlide = index;
}

function changeSlide(step) {
    showSlide((currentSlide + step + slides.length) % slides.length);
}

function goToSlide(index) {
    showSlide(index);
}

if (slides.length > 1) {
    setInterval(() => changeSlide(1), 5000);
}

function openMenuLightbox() {
    document.getElementById('menu-lightbox').style.display = 'block';
}

function closeMenuLightbox() {
    document.getElementById('menu-lightbox').style.display = 'none';
}

function bookOnline() {
    const name = document.getElementById('book-name').value.trim();
    const phone = document.getElementById('book-phone').value.trim();
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;
    const guests = document.getElementById('book-guests').value;

    if (!name || !phone || !date || !time || !guests) {
        alert('Пожалуйста, заполните имя, телефон, дату, время и количество гостей.');
        return;
    }

    const message = `Здравствуйте! Хочу забронировать столик в бистро MAMIE.\nИмя: ${name}\nТелефон: ${phone}\nДата: ${date}\nВремя: ${time}\nКоличество гостей: ${guests}`;
    window.open(`https://t.me{encodeURIComponent(message)}`, '_blank');
}

const initialReviews = [
    { name: 'Екатерина Б.', stars: '★★★★★', text: 'Очаровательное место! Луковый суп просто изумительный, а интерьер французского прованса влюбляет в себя с первой минуты. Обслуживание на высшем уровне.' },
    { name: 'Александр М.', stars: '★★★★★', text: 'Один из лучших ресторанов на Большой Никитской. Антрекот с перечным соусом и тартар выше всяких похвал, очень правильная винная карта.' },
    { name: 'Мария К.', stars: '★★★★★', text: 'Приходили на утренний завтрак — бриошь с крабом и кофе невероятные! Атмосфера уютного загородного дома во Франции прямо в центре Москвы.' },
    { name: 'Дмитрий В.', stars: '★★★★★', text: 'Очень стильный интерьер с винтажной мебелью и потолком из старых досок. Приятный приглушённый свет вечером, идеально для свидания.' },
    { name: 'Анна Соколова', stars: '★★★★★', text: 'Утка из печи тает во рту! Официанты прекрасно разбираются в меню и помогают подобрать вино под каждое блюдо.' },
    { name: 'Игорь Лебедев', stars: '★★★★☆', text: 'Вкусная еда и отличная музыка, но вечером в пятницу очень плотная посадка — столик лучше бронировать сильно заранее.' },
    { name: 'Ольга Т.', stars: '★★★★★', text: 'Обожаю Mamie за стабильность качества. Артишоки с рукколой и говяжий язык с соусом тоннато — мои фавориты уже не первый год.' },
    { name: 'Сергей Г.', stars: '★★★★★', text: 'Заходили на бранч в выходной. Взбитый топлёный творог с сорбетом и свежая выпечка просто восторг. Обязательно вернёмся.' },
    { name: 'Виктория П.', stars: '★★★★★', text: 'Чувствуешь себя как в маленьком парижском бистро. Очень душевный персонал, встретили с улыбкой, всё приносили вовремя.' },
    { name: 'Максим Орлов', stars: '★★★★★', text: 'Прекрасная открытая кухня и аромат свежей выпечки. Паста и десерты на высшем уровне, заслуженная награда «Хорошее место».' },
    { name: 'Наталья Б.', stars: '★★★★★', text: 'Отмечали здесь день рождения в узком кругу. Всё прошло идеально: от бронирования столика до комплимента от шефа.' },
    { name: 'Артём К.', stars: '★★★★☆', text: 'Кухня великолепная, порции честные, продукты свежайшие. В пиковые часы бывает шумновато, но для формата бистро это органично.' },
    { name: 'Елена Романова', stars: '★★★★★', text: 'Лёгкие авторские коктейли и потрясающий луковый суп. Пожалуй, самое атмосферное заведение на всей Большой Никитской.' },
    { name: 'Кирилл Д.', stars: '★★★★★', text: 'Порадовало, что можно зайти с небольшой собакой — персонал сразу предложил миску с водой. Еда выше всяких похвал!' },
    { name: 'София
Telegram – a new era of messaging
Telegram – a new era of messaging
telegram.org


.', stars: '★★★★★', text: 'Каждый визит сюда — маленький отпуск в Провансе. Десерты не приторные, сбалансированные, а кофе варят безупречно.' }
];

let reviewsExpanded = false;

function renderReviews() {
    const list = document.getElementById('reviews-list');
    list.innerHTML = '';
    const visibleList = reviewsExpanded ? initialReviews : initialReviews.slice(0, 4);

    visibleList.forEach(rev => {
        const item = document.createElement('div');
        item.className = 'review-item';

        const header = document.createElement('div');
        header.className = 'review-header';

        const nameSpan = document.createElement('span');
        nameSpan.className = 'review-name';
        nameSpan.textContent = rev.name;

        const starsSpan = document.createElement('span');
        starsSpan.className = 'review-stars';
        starsSpan.textContent = rev.stars;

        const textP = document.createElement('p');
        textP.className = 'review-text';
        textP.textContent = rev.text;

        header.appendChild(nameSpan);
        header.appendChild(starsSpan);
        item.appendChild(header);
        item.appendChild(textP);
        list.appendChild(item);
    });
}

function toggleReviews() {
    reviewsExpanded = !reviewsExpanded;
    document.getElementById('toggle-reviews-btn').textContent = reviewsExpanded ? 'Свернуть отзывы' : `Показать все ${initialReviews.length} отзывов`;
    renderReviews();
}

function addLocalReview() {
    const name = document.getElementById('rev-name').value.trim();
    const stars = document.getElementById('rev-rating').value;
    const text = document.getElementById('rev-text').value.trim();

    if (!name || !text) {
        alert('Пожалуйста, укажите ваше имя и текст отзыва.');
        return;
    }

    initialReviews.unshift({ name, stars, text });
    document.getElementById('rev-name').value = '';
    document.getElementById('rev-text').value = '';
    renderReviews();
}

renderReviews(); Н





