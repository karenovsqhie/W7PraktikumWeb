const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const homeLink = document.getElementById("homeLink");
const aboutLink = document.getElementById("aboutLink");
const homeSection = document.getElementById("homeSection");
const aboutSection = document.getElementById("aboutSection");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const task = input.value.trim();

  if (task === "") {
    alert("You're trying to add nothing, mate...");
    return;
  }

  const li = document.createElement("li");
  li.textContent = task;

  const delBtn = document.createElement("button");
  delBtn.textContent = "Hapus";
  delBtn.className = "del-btn";
  delBtn.onclick = function() {
    li.remove();
    alert("Task deleted!");
  };

  li.appendChild(delBtn);
  list.appendChild(li);
  input.value = "";

  alert("Task added! Don't forget to set alarm to do the task so that you dont procrastinate :> ");
});

homeLink.addEventListener("click", function() {
  homeSection.classList.add("active");
  aboutSection.classList.remove("active");
});

aboutLink.addEventListener("click", function() {
  aboutSection.classList.add("active");
  homeSection.classList.remove("active");
});
