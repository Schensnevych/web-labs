import { loadJSON } from "./api.js";
import { extraPrice } from "./data.js";

const items = await loadJSON("data/items.json");

const form = document.querySelector("#order-form");
const totalLine = document.querySelector("#total");

// Що людина вибрала у формі
function readOrder() {
    const data = new FormData(form);
    return {
        name: data.get("name"),
        item: data.get("item"),
        option: data.get("option"),
        qty: Number(data.get("qty")),
        extra: data.has("extra")
    };
}

// Рахуємо суму
function getTotal(order) {
    const item = items.find((one) => one.id === order.item);
    let total = item[order.option] * order.qty;
    if (order.extra) {
        total = total + extraPrice * order.qty;
    }
    return total;
}

// Показуємо суму під формою
function showTotal() {
    const order = readOrder();
    if (order.item === "" || order.qty < 1) {
        totalLine.textContent = "Виберіть напій і кількість.";
    } else {
        totalLine.textContent = `Разом: ${getTotal(order)} ₴`;
    }
}

form.addEventListener("input", showTotal);
window.addEventListener("pageshow", showTotal);
showTotal();

// Тексти повідомлень
const messages = {
    name: "Напишіть ім’я, щонайменше 2 літери.",
    phone: "Напишіть +380 і ще 9 цифр.",
    item: "Виберіть напій зі списку.",
    qty: "Напишіть число від 1 до 10."
};

// Перевіряємо одне поле
function checkField(id) {
    const field = document.querySelector(`#${id}`);
    const errorLine = document.querySelector(`#${id}-error`);
    if (field.validity.valid) {
        errorLine.textContent = "";
    } else {
        errorLine.textContent = messages[id];
        field.setAttribute("aria-describedby", `${id}-error`);
    }
}

form.addEventListener("change", (event) => {
    if (event.target.id in messages) {
        checkField(event.target.id);
    }
});

// Людина натиснула «Замовити»
form.noValidate = true;
form.addEventListener("submit", (event) => {
    for (const id of ["name", "phone", "item", "qty"]) {
        checkField(id);
    }
    if (form.checkValidity()) {
        saveOrder();
    } else {
        event.preventDefault();
        form.querySelector("input:invalid, select:invalid").focus();
    }
});

// Запам’ятовуємо замовлення в браузері
function saveOrder() {
    const order = readOrder();
    order.total = getTotal(order);
    localStorage.setItem("order", JSON.stringify(order));
}
