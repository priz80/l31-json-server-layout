import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../scss/main.scss";
import { render, renderError, renderMassage } from "./modules/render";

import { UserServices } from "./modules/UserServices";
import { editUser } from "./modules/editUser";
import { removeUser } from "./modules/removeUser";
import { checkedStatus } from "./modules/checkedStatus";
import { selectTable } from "./modules/selectTable";

const userServices = new UserServices();
let usersState = [];

// 1. Первичная загрузка данных при старте приложения
const init = async () => {
  try {
    usersState = await userServices.getUsers();
    render(usersState);
    if (usersState.length === 0) {
      renderMassage();
    }
  } catch (error) {
    console.error("Ошибка загрузки пользователей:", error.message);
    renderError();
    document.getElementById("retry-btn")?.addEventListener("click", init);
  }
};

const { startEdit, handleUserRemoved } = editUser(userServices, {
  onUserAdded: (createdUser) => {
    usersState.push(createdUser);
    render(usersState);
  },
  onUserUpdated: (updatedUser) => {
    usersState = usersState.map((user) =>
      user.id === updatedUser.id ? updatedUser : user,
    );
    render(usersState);
  },
});

removeUser(
  userServices,
  (removeId) => {
    usersState = usersState.filter((user) => user.id !== removeId);
    handleUserRemoved(removeId);
    render(usersState);
  },
  (editId) => {
    const user = usersState.find((user) => user.id === editId);
    if (user) startEdit(user);
  },
);

checkedStatus(userServices, (checkId, newAccess) => {
  const user = usersState.find((user) => user.id === checkId);
  if (user) user.access = newAccess;
});

selectTable(userServices, (selectState) => {
  usersState = selectState;
  render(usersState);
  return;
});

init();
