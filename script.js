// -------- FORM VALIDATION --------
document.getElementById('myForm').addEventListener('submit', function(e) {
  e.preventDefault();
  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let msg = "";

  if (name === "" || email === "") {
    msg = "Please fill all required fields.";
    document.getElementById('formMsg').style.color = "red";
  } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    msg = "Invalid email format.";
    document.getElementById('formMsg').style.color = "red";
  } else {
    msg = "Form submitted successfully!";
    document.getElementById('formMsg').style.color = "green";
    this.reset();
  }
  document.getElementById('formMsg').innerText = msg;
});

// -------- DYNAMIC TO-DO LIST --------
function addTask() {
  let taskInput = document.getElementById('taskInput');
  let taskValue = taskInput.value.trim();

  if (taskValue === "") return;

  let li = document.createElement("li");
  li.innerHTML = `<span>${taskValue}</span> <button onclick="removeTask(this)">Remove</button>`;
  document.getElementById("taskList").appendChild(li);

  taskInput.value = "";
}

function removeTask(button) {
  button.parentElement.remove();
}
