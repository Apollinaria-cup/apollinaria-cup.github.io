var currentSlide = 0;
var slides = document.getElementsByClassName("slide-img");
var dots = document.getElementsByClassName("dot");

function showSlide(index) {
    if (!slides.length) return;
    for (var i = 0; i < slides.length; i++) {
        slides[i].classList.remove("active");
        if (dots[i]) dots[i].classList.remove("active");
    }
    slides[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
    currentSlide = index;
}

function changeSlide(step) {
    showSlide((currentSlide + step + slides.length) % slides.length);
}

function goToSlide(index) {
    showSlide(index);
}

setInterval(function() { changeSlide(1); }, 5000);

function openMenuLightbox() {
    document.getElementById("menu-lightbox").style.display = "block";
}

function closeMenuLightbox() {
    document.getElementById("menu-lightbox").style.display = "none";
}

function goYandex() {
    var u = ["https://", "eda.yandex.ru/restaurant/mamie", "?utm_campaign=eda_superapp_maps_iphone", "&utm_medium=referral&utm_source=rst_shared_link"].join("");
    window.location.href = u;
}

function goTg() {
    window.location.href = ["https://", "t.me/", "mamie_restaurant"].join("");
}

function goWa() {
    window.location.href = ["https://", "wa.me/", "79175171244"].join("");
}

function bookOnline() {
    var name = document.getElementById("book-name").value.trim();
    var phone = document.getElementById("book-phone").value.trim();
    var date = document.getElementById("book-date").value;
    var time = document.getElementById("book-time").value;
    var guests = document.getElementById("book-guests").value;
    if (!name || !phone || !date || !time || !guests) {
        alert("Пожалуйста, заполните имя, телефон, дату, время и количество гостей.");
        return;
    }
    var msg = "Здравствуйте! Хочу забронировать столик в бистро MAMIE.\nИмя: " + name + "\nТелефон: " + phone + "\nДата: " + date + "\nВремя: " + time + "\nКоличество гостей: " + guests;
    window.location.href = ["https://", "t.me/", "mamie_restaurant?text="].join("") + encodeURIComponent(msg);
}
