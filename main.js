let addbutton = document.querySelector("#addtaskbutton");
let inputtask = document.querySelector("#taskInput");
let taskList = document.querySelector(".task-list");
(function () {
  if (localStorage.length > 0) {
    for (let i = 0; i < localStorage.length; i++) {
      let todokey = localStorage.key(i);
      let { title, checked } = JSON.parse(localStorage.getItem(todokey));
      addTodo(title, checked, todokey, true);
    }
  }
})();

function addTodo(title, checkstatus, key, onreload) {
  let newdiv = document.createElement("div");
  let input = document.createElement("input");
  input.type = "checkbox";
  input.classList.add("checkcomplete");
  let span = document.createElement("span");
  span.innerText = title;
  if (onreload) {
    if (checkstatus === "off") {
      span.innerHTML = `<s>${title}</s>`;
      input.checked = "true";
    }
  }
  input.addEventListener("change", (e) => {
    if (checkstatus === "on") {
      checkstatus = "off";
      span.innerHTML = `<s>${title}</s>`;
      // e.target.value = checkstatus;
    } else {
      checkstatus = "on";
      span.innerHTML = `${title}`;
      // e.target.value = checkstatus;
    }
    editcheckstatus(title, checkstatus, key);
  });
  let deleteicon = document.createElement("button");
  deleteicon.classList.add("delete-icon");
  deleteicon.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M17 6H22V8H20V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V8H2V6H7V3C7 2.44772 7.44772 2 8 2H16C16.5523 2 17 2.44772 17 3V6ZM9 11V17H11V11H9ZM13 11V17H15V11H13ZM9 4V6H15V4H9Z"></path></svg>';
  let editicon = document.createElement("button");
  editicon.classList.add("edit-icon");
  editicon.innerHTML =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M9.24264 18.9967H21V20.9967H3V16.754L12.8995 6.85453L17.1421 11.0972L9.24264 18.9967ZM14.3137 5.44032L16.435 3.319C16.8256 2.92848 17.4587 2.92848 17.8492 3.319L20.6777 6.14743C21.0682 6.53795 21.0682 7.17112 20.6777 7.56164L18.5563 9.68296L14.3137 5.44032Z"></path></svg>';
  editicon.addEventListener("click", () => {
    inputtask.value = span.innerText;
    inputtask.focus();
    newdiv.remove();
    deleteTodo(key);
  });
  deleteicon.addEventListener("click", () => {
    newdiv.remove();
    deleteTodo(key);
  });
  newdiv.append(input);
  newdiv.append(span);
  newdiv.append(editicon);
  newdiv.append(deleteicon);
  taskList.append(newdiv);
}
function deleteTodo(key) {
  localStorage.removeItem(key);
}
function editcheckstatus(todotitle, checkedstatus, key) {
  localStorage.setItem(
    key,
    JSON.stringify({
      title: todotitle,
      checked: checkedstatus,
    })
  );
}
addbutton.addEventListener("click", () => {
  if (!inputtask.value) return;
  let uniquekey = Date.now().toString();
  console.log(uniquekey);
  localStorage.setItem(
    uniquekey,
    JSON.stringify({
      title: inputtask.value,
      checked: "on",
    })
  );
  addTodo(inputtask.value, "on", uniquekey, false);
  inputtask.value = "";
});
inputtask.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addbutton.click();
  }
});
