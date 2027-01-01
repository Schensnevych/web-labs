import { loadJSON } from "./api.js";
import { optionNames } from "./data.js";

const items = await loadJSON("data/items.json");

const summary = document.querySelector("#summary");
const order = JSON.parse(localStorage.getItem("order"));

if (order === null) {
    summary.textContent = "Ви ще нічого не замовили.";
} else {
    const item = items.find((one) => one.id === order.item);
    const option = optionNames[order.option];
    summary.textContent = `${order.name}, ваше замовлення: ${item.name}, ${option}, кількість: ${order.qty}. Разом: ${order.total} ₴.`;
}
