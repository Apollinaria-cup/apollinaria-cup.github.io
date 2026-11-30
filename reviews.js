var GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwNolYFZ25KEp2UVsqqxpl4iA97QK4y-34E1RWdnR7UBzmnWHPjttM_M5p1bEYfwtij/exec";

var baseReviews = [
    { name: "Екатерина Б.", stars: "★★★★★", text: "Очаровательное место! Луковый суп просто изумительный, а интерьер французского прованса влюбляет в себя с первой минуты. Обслуживание на высшем уровне." },
    { name: "Александр М.", stars: "★★★★★", text: "Один из лучших ресторанов на Большой Никитской. Антрекот с перечным соусом и тартар выше всяких похвал, очень правильная винная карта." },
    { name: "Мария К.", stars: "★★★★★", text: "Приходили на утренний завтрак — бриошь с крабом и кофе невероятные! Атмосфера уютного загородного дома во Франции прямо в центре Москвы." },
    { name: "Дмитрий В.", stars: "★★★★★", text: "Очень стильный интерьер с винтажной мебелью и потолком из старых досок. Приятный приглушённый свет вечером, идеально для свидания." },
    { name: "Анна Соколова", stars: "★★★★★", text: "Утка из печи тает во рту! Официанты прекрасно разбираются в меню и помогают подобрать вино под каждое блюдо." },
    { name: "Игорь Лебедев", stars: "★★★★☆", text: "Вкусная еда и отличная музыка, но вечером в пятницу очень плотная посадка — столик лучше бронировать сильно заранее." },
    { name: "Ольга Т.", stars: "★★★★★", text: "Обожаю Mamie за стабильность качества. Артишоки с рукколой и говяжий язык с соусом тоннато — мои фавориты уже не первый год." },
    { name: "Сергей Г.", stars: "★★★★★", text: "Заходили на бранч в выходной. Взбитый топлёный творог с сорбетом и свежая выпечка просто восторг. Обязательно вернёмся." },
    { name: "Виктория П.", stars: "★★★★★", text: "Чувствуешь себя как в маленьком парижском бистро. Очень душевный персонал, встретили с улыбкой, всё приносили вовремя." },
    { name: "Максим Орлов", stars: "★★★★★", text: "Прекрасная открытая кухня и аромат свежей выпечки. Паста и десерты на высшем уровне, заслуженная награда «Хорошее место»." },
    { name: "Наталья Б.", stars: "★★★★★", text: "Отмечали здесь день рождения в узком кругу. Всё прошло идеально: от бронирования столика до комплимента от шефа." },
    { name: "Артём К.", stars: "★★★★☆", text: "Кухня великолепная, порции честные, продукты свежайшие. В пиковые часы бывает шумновато, но для формата бистро это органично." },
    { name: "Елена Романова", stars: "★★★★★", text: "Лёгкие авторские коктейли и потрясающий луковый суп. Пожалуй, самое атмосферное заведение на всей Большой Никитской." },
    { name: "Кирилл Д.", stars: "★★★★★", text: "Порадовало, что можно зайти с небольшой собакой — персонал сразу предложил миску с водой. Еда выше всяких похвал!" },
    { name: "София Н.", stars: "★★★★★", text: "Каждый визит сюда — маленький отпуск в Провансе. Десерты не приторные, сбалансированные, а кофе варят безупречно." }
];

var allReviews = baseReviews.slice();
var isAllShown = false;

function drawReviews() {
    var box = document.getElementById("reviews-list");
    if (!box) return;
    box.innerHTML = "";
    var total = isAllShown ? allReviews.length : 4;
    for (var i = 0; i < total; i++) {
        var r = allReviews.at(i);
        var item = document.createElement("div");
        item.className = "review-item";
        item.innerHTML = '<div class="review-header"><span class="review-name"></span><span class="review-stars"></span></div><p class="review-text"></p>';
        item.querySelector(".review-name").textContent = r.name;
        item.querySelector(".review-stars").textContent = r.stars;
        item.querySelector(".review-text").textContent = r.text;
        box.appendChild(item);
    }
}

function toggleReviews() {
    isAllShown = !isAllShown;
    document.getElementById("toggle-reviews-btn").textContent = isAllShown ? "Свернуть отзывы" : "Показать все отзывы";
    drawReviews();
}

function loadCloudReviews() {
    if (GOOGLE_SCRIPT_URL.indexOf("http") !== 0) return;
    fetch(GOOGLE_SCRIPT_URL)
        .then(function(res) { return res.json(); })
        .then(function(cloudData) {
            allReviews = cloudData.concat(baseReviews);
            drawReviews();
        })
        .catch(function() {});
}

function addLocalReview() {
    var


= document.getElementById("rev-name").value.trim();
    var stars = document.getElementById("rev-rating").value;
    var text = document.getElementById("rev-text").value.trim();
    if (!name || !text) { alert("Укажите ваше имя и текст отзыва."); return; }

    var newRev = { name: name, stars: stars, text: text };
    allReviews.unshift(newRev);
    document.getElementById("rev-name").value = "";
    document.getElementById("rev-text").value = "";
    drawReviews();

    if (GOOGLE_SCRIPT_URL.indexOf("http") === 0) {
        fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain" },
            body: JSON.stringify(newRev)
        });
    }
}

drawReviews();
loadCloudReviews();
