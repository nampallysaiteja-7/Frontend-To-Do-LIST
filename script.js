let arr = [
  "I wake at 07:00 AM",
  "I Fresh at 08:00 AM",
  "I Eat Breakfast at 09:00 AM"
];

let editIndex = null;
let deleteIndex = null;

function display() {
  let trs = "";
  for (let ind in arr) {
    trs += `
    <tr>
      <td>${arr[ind]}</td>
      <td>
        <button class="btn btn-danger btn-sm" onclick="showDeleteModal(${ind});">
          <i class="fas fa-trash"></i>
        </button>
      </td>
      <td>
        <button class="btn btn-warning btn-sm" onclick="showEditModal(${ind});">
          <i class="fas fa-edit"></i>
        </button>
      </td>
    </tr>
    `;
  }

  let table = `
  <table class="table table-striped table-hover">
    <thead>
      <tr>
        <th>Task</th>
        <th>Delete</th>
        <th>Edit</th>
      </tr>
    </thead>
    <tbody>
      ${trs}
    </tbody>
  </table>
  `;

  document.getElementById("ref").innerHTML = table;
}

display();

function addTask() {
  let textBoxElem = document.getElementById("textbox");
  let task = textBoxElem.value.trim();
  if (task === "") return;
  arr.push(task);
  display();
  textBoxElem.value = "";
}


function showEditModal(index) {
  editIndex = index;
  let modal = new bootstrap.Modal(document.getElementById('editModal'));
  document.getElementById('editInput').value = arr[index];
  modal.show();
}


document.getElementById('saveEditBtn').addEventListener('click', function() {
  let newTask = document.getElementById('editInput').value.trim();
  if (newTask !== "") {
    arr[editIndex] = newTask;
    display();
    bootstrap.Modal.getInstance(document.getElementById('editModal')).hide();
  }
});

function showDeleteModal(index) {
  deleteIndex = index;
  let modal = new bootstrap.Modal(document.getElementById('deleteModal'));
  modal.show();
}

document.getElementById('confirmDeleteBtn').addEventListener('click', function() {
  arr.splice(deleteIndex, 1);
  display();
  bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
});