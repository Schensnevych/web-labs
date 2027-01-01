"use strict";

import { loadJSON } from "./api.js";
import { showWeather } from "./weather.js";

// Дані закладу
const placeName = "Кав’ярня";
let openHour = 8;
let closeHour = 21;
console.log(`${placeName}: у будні з ${openHour}:00 до ${closeHour}:00`);

// Котра година і який день
const now = new Date();
const currentHour = now.getHours();
const day = now.getDay();

// Субота (6) і неділя (0): інші години
if (day === 6 || day === 0) {
    openHour = 9;
    closeHour = 20;
}
console.log(`Година: ${currentHour}, день: ${day}, зачиняємо о ${closeHour}:00`);

// Привітання для будь-якої години
function getGreeting(hour) {
    if (hour < 12) {
        return "Доброго ранку! Почніть день з еспресо.";
    } else if (hour < 18) {
        return "Добрий день! Час на капучино.";
    } else {
        return "Добрий вечір! Лате зігріє після роботи.";
    }
}

// Показуємо привітання на сторінці
const greetingLine = document.querySelector("#greeting");
greetingLine.textContent = getGreeting(currentHour);

// Відчинено чи зачинено
function getStatus(hour, from, to) {
    if (hour >= from && hour < to) {
        return `Зараз відчинено, чекаємо вас до ${to}:00.`;
    } else {
        return `Зараз зачинено. Сьогодні години роботи: ${from}:00–${to}:00.`;
    }
}

const statusLine = document.querySelector("#status");
statusLine.textContent = getStatus(currentHour, openHour, closeHour);

// Картка для однієї позиції
function createCard(item, option) {
    const card = document.createElement("li");

    const image = document.createElement("img");
    image.src = `images/${item.id}.png`;
    image.alt = item.alt;
    image.width = 800;
    image.height = 600;

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = "order.html";
    link.textContent = item.name;
    title.append(link);

    const note = document.createElement("p");
    note.textContent = item.note;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `${item[option]} ₴`;

    card.append(image, title, note, price);
    return card;
}

// Ставимо картки на сторінку
let items = [];
const cardList = document.querySelector("#cards");
const firstButton = document.querySelector("#first-option");
const secondButton = document.querySelector("#second-option");
const cardStatus = document.querySelector("#cards-status");
const retryButton = document.querySelector("#retry");

function showCards(option) {
    cardList.replaceChildren();
    for (const item of items) {
        cardList.append(createCard(item, option));
    }
    firstButton.setAttribute("aria-pressed", option === "small");
    secondButton.setAttribute("aria-pressed", option === "large");
}

firstButton.addEventListener("click", () => showCards("small"));
secondButton.addEventListener("click", () => showCards("large"));

// Завантажуємо список і повідомляємо, що відбувається
async function loadCards() {
    cardStatus.textContent = "Завантажуємо список…";
    retryButton.hidden = true;
    try {
        items = await loadJSON("data/items.json");
        showCards("small");
        cardStatus.textContent = "";
    } catch (error) {
        console.error(error);
        cardStatus.textContent = "Не вдалося завантажити список.";
        retryButton.hidden = false;
    }
}

retryButton.addEventListener("click", loadCards);
loadCards();
showWeather();
