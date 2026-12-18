export class UserServices {
  // Объявление приватного поля в начале класса
  #baseUrl;

  constructor(baseUrl = "") {
    this.#baseUrl = baseUrl;
  }

  // Единый приватный метод для всех HTTP-запросов
  async #request(endpoint, options = {}) {
    const response = await fetch(
      `${this.#baseUrl}${endpoint}`,
      {
        headers: {
          "Content-Type": "application/json",
          ...options.headers,
        },
        ...options,
      },
    );

    // fetch не считает статусы 404 или 500 ошибкой, поэтому проверяем вручную
    if (!response.ok) {
      throw new Error(
        `Ошибка сервера: ${response.status} ${response.statusText}`,
      );
    }

    // При DELETE-запросе тело ответа может быть пустым (204 No Content)
    if (response.status === 204) {
      return null;
    }

    return response.json();
  }

  // Получить всех пользователей (GET)
  getUsers() {
    return this.#request("/users");
  }

  // Добавить нового пользователя (POST)
  addUser(user) {
    return this.#request("/users", {
      method: "POST",
      body: JSON.stringify(user),
    });
  }

  // Частично обновить пользователя (PATCH)
  updateUser(id, data) {
    return this.#request(`/users/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  // Удалить пользователя (DELETE)
  deleteUser(id) {
    return this.#request(`/users/${id}`, {
      method: "DELETE",
    });
  }
}
