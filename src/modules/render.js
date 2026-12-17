export const render = (users) => {
  const tbody = document.getElementById("table-body"); // укажите ваш селектор tbody

  tbody.innerHTML = users
    .map(
      (user) => `
      <tr data-id="${user.id}">
        
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.children ? "Есть" : "Нет"}</td>
        <td>
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" role="switch" ${user.access ? "checked" : ""}>
          </div>
        </td>
        <td>
          <div class="btn-group btn-group-sm" role="group">
            <button type="button" class="btn btn-warning btn-edit" data-tooltip="Редактировать" aria-label="Редактировать"><i class="bi bi-pencil-square"></i></button>
            <button type="button" class="btn btn-danger btn-remove" data-tooltip="Удалить" aria-label="Удалить"><i class="bi bi-trash"></i></button>
          </div>
        </td>
      </tr>
    `,
    )
    .join("");
};

export const renderError = (
  message = "Не удалось загрузить данные. Проверьте, запущен ли json server.",
) => {
  const tbody = document.getElementById("table-body");

  tbody.innerHTML = `
    <tr>
      <td colspan="6" class="p-4">
        <div class="alert alert-danger d-flex align-items-center justify-content-between mb-0" role="alert">
          <div>
            <i class="bi bi-exclamation-triangle-fill me-2"></i>
            <strong>Ошибка соединения:</strong> ${message}
          </div>
          <button type="button" class="btn btn-outline-danger btn-sm" id="retry-btn">
            Повторить
          </button>
        </div>
      </td>
    </tr>
  `;
};

export const renderMassage = (
  message = "Список пуст. Заполните форму и сохраните",
) => {
  const tbody = document.getElementById("table-body");

  tbody.innerHTML = `
    <tr>
      <td colspan="6" class="p-4">
        <div class="alert alert-danger d-flex align-items-center justify-content-between mb-0" role="alert">
          <div>
             Сообщение сервера: ${message}
          </div>
        </div>
      </td>
    </tr>
  `;
};
