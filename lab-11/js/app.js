"use strict";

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
