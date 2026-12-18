import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../scss/main.scss";
import { render, renderError, renderMassage } from "./modules/Render";

import { UserServices } from "./modules/UserServices";
import { editUserList } from "./modules/EditUserList";
import { removeUser } from "./modules/RemoveUser";
import { checkedAccessStatus } from "./modules/CheckedAccessStatus";
import { selectUserList } from "./modules/SelectUserList";
import { findUserName } from "./modules/FindUserName";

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

const { startEdit, handleUserRemoved } = editUserList(userServices, {
  onUserAdded: (createdUser) => {
    const btnGroup = document.querySelector(".btn-group");
    btnGroup.querySelectorAll("button").forEach((b) => {
      b.classList.remove("active");
      if (b.id === "btn-isAll") {
        b.classList.add("active");
      }
    });

    usersState.push(createdUser);
    // render(usersState);
    init();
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

checkedAccessStatus(userServices, (checkId, newAccess) => {
  const user = usersState.find((user) => user.id === checkId);
  if (user) user.access = newAccess;
});

selectUserList(userServices, (selectState) => {
  usersState = selectState;
  render(usersState);
  return;
});

findUserName(userServices, (filtered) => {
  usersState = filtered;
  render(usersState);
  return;
});

init();