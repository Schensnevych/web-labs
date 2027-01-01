// Завантажуємо дані за адресою
export async function loadJSON(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Сервер відповів: ${response.status}`);
    }
    return response.json();
}
