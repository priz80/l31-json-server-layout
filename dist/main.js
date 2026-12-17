/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _modules_UserServices__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./modules/UserServices */ \"./src/modules/UserServices.js\");\n/* harmony import */ var _modules_render__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./modules/render */ \"./src/modules/render.js\");\n/* harmony import */ var _modules_addUser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./modules/addUser */ \"./src/modules/addUser.js\");\n\r\n\r\n\r\n\r\nconst userServices = new _modules_UserServices__WEBPACK_IMPORTED_MODULE_0__.UserServices(\"http://localhost:4545\");\r\n\r\n(0,_modules_render__WEBPACK_IMPORTED_MODULE_1__.render)(userServices);\r\n(0,_modules_addUser__WEBPACK_IMPORTED_MODULE_2__.addUser)(userServices);\n\n//# sourceURL=webpack://json-sever__lesson/./src/index.js?\n}");

/***/ },

/***/ "./src/modules/UserServices.js"
/*!*************************************!*\
  !*** ./src/modules/UserServices.js ***!
  \*************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   UserServices: () => (/* binding */ UserServices)\n/* harmony export */ });\nclass UserServices {\r\n  // Объявление приватного поля в начале класса\r\n    #baseUrl;\r\n    \r\n  constructor(baseUrl) {\r\n    this.#baseUrl = baseUrl;\r\n  }\r\n\r\n  // Единый приватный метод для всех HTTP-запросов\r\n  async #request(endpoint, options = {}) {\r\n    const response = await fetch(`${this.#baseUrl}${endpoint}`, {\r\n      headers: {\r\n        \"Content-Type\": \"application/json\",\r\n        ...options.headers,\r\n      },\r\n      ...options,\r\n    });\r\n\r\n    // fetch не считает статусы 404 или 500 ошибкой, поэтому проверяем вручную\r\n    if (!response.ok) {\r\n      throw new Error(\r\n        `Ошибка сервера: ${response.status} ${response.statusText}`,\r\n      );\r\n    }\r\n\r\n    // При DELETE-запросе тело ответа может быть пустым (204 No Content)\r\n    if (response.status === 204) {\r\n      return null;\r\n    }\r\n\r\n    return response.json();\r\n  }\r\n\r\n  // Получить всех пользователей (GET)\r\n  getUsers() {\r\n    return this.#request(\"/users\");\r\n  }\r\n\r\n  // Добавить нового пользователя (POST)\r\n  addUser(user) {\r\n    return this.#request(\"/users\", {\r\n      method: \"POST\",\r\n      body: JSON.stringify(user),\r\n    });\r\n  }\r\n\r\n  // Частично обновить пользователя (PATCH)\r\n  updateUser(id, data) {\r\n    return this.#request(`/users/${id}`, {\r\n      method: \"PATCH\",\r\n      body: JSON.stringify(data),\r\n    });\r\n  }\r\n\r\n  // Удалить пользователя (DELETE)\r\n  deleteUser(id) {\r\n    return this.#request(`/users/${id}`, {\r\n      method: \"DELETE\",\r\n    });\r\n  }\r\n}\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/UserServices.js?\n}");

/***/ },

/***/ "./src/modules/addUser.js"
/*!********************************!*\
  !*** ./src/modules/addUser.js ***!
  \********************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   addUser: () => (/* binding */ addUser)\n/* harmony export */ });\n/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./render */ \"./src/modules/render.js\");\n\r\n\r\nconst addUser = (userServices) => {\r\n  const form = document.querySelector(\"form\");\r\n  const formName = document.getElementById(\"form-name\");\r\n  const formEmail = document.getElementById(\"form-email\");\r\n  const formChildren = document.getElementById(\"form-children\");\r\n\r\n  form.addEventListener(\"submit\", async (e) => {\r\n    e.preventDefault();\r\n\r\n    const newUser = {\r\n      name: formName.value.trim(),\r\n      email: formEmail.value.trim(),\r\n      children: formChildren.checked,\r\n      access: false,\r\n    };\r\n\r\n    try {\r\n      await userServices.addUser(newUser);\r\n      const users = await userServices.getUsers();\r\n      (0,_render__WEBPACK_IMPORTED_MODULE_0__.render)(users);\r\n      form.reset(); // Очищаем поля формы после успешной отправки\r\n    } catch (error) {\r\n      console.error(\"Не удалось добавить пользователя:\", error.message);\r\n    }\r\n  });\r\n};\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/addUser.js?\n}");

/***/ },

/***/ "./src/modules/render.js"
/*!*******************************!*\
  !*** ./src/modules/render.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   render: () => (/* binding */ render)\n/* harmony export */ });\nconst render = async (userServices) => {\r\n  const users = await userServices.getUsers();\r\n  const tBody = document.getElementById(\"table-body\");\r\n\r\n  tBody.innerHTML = \"\";\r\n\r\n  users.forEach((user) => {\r\n    tBody.insertAdjacentHTML(\r\n      \"beforeend\",\r\n      `\r\n            <tr>\r\n                <th scope=\"row\">${user.id}</th>\r\n                                <td>${user.name}</td>\r\n                                <td>${user.email}</td>\r\n                                <td>${user.children ? \"Есть\" : \"Нет\"}</td>\r\n                                <td>\r\n                                    <div class=\"form-check form-switch\">\r\n                                        <input class=\"form-check-input\" type=\"checkbox\" role=\"switch\"\r\n                                            id=\"form-children\" ${user.access ? \"checked\" : \"\"}>\r\n                                    </div>\r\n                                </td>\r\n                                <td>\r\n                                    <div class=\"btn-group btn-group-sm\" role=\"group\" aria-label=\"Basic example\">\r\n                                        <button type=\"button\" class=\"btn btn-warning\">\r\n                                            <i class=\"bi-pencil-square\"></i>\r\n                                        </button>\r\n                                        <button type=\"button\" class=\"btn btn-danger\">\r\n                                            <i class=\"bi-person-x\"></i>\r\n                                        </button>\r\n                                    </div>\r\n                                </td>\r\n                            </tr>\r\n            `,\r\n    );\r\n  });\r\n};\r\n\n\n//# sourceURL=webpack://json-sever__lesson/./src/modules/render.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => {
/******/ 		Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ 	};
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;