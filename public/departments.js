let departments = [];
let editId = null;

function showMessage(text, color) {
  const message = document.getElementById('message');
  message.innerText = text;
  message.style.color = color;
}

function loadDepartments() {
  fetch('/departments')
    .then(response => response.json())
    .then(data => {
      departments = data;
      let rows = '';
      for (let i = 0; i < data.length; i++) {
        rows = rows + '<tr>' +
          '<td>' + data[i].id + '</td>' +
          '<td>' + data[i].name + '</td>' +
          '<td><span class="badge bg-primary">' + data[i].doctor_count + '</span></td>' +
          '<td>' +
          '<button class="btn btn-warning btn-sm" onclick="editDepartment(' + i + ')">Edit</button> ' +
          '<button class="btn btn-danger btn-sm" onclick="deleteDepartment(' + data[i].id + ')">Delete</button>' +
          '</td>' +
          '</tr>';
      }
      document.getElementById('departmentTable').innerHTML = rows;
    });
}

function editDepartment(index) {
  editId = departments[index].id;
  document.getElementById('name').value = departments[index].name;
  document.getElementById('formTitle').innerText = 'Edit Department';
  document.getElementById('saveButton').innerText = 'Update';
}

function resetForm() {
  editId = null;
  document.getElementById('name').value = '';
  document.getElementById('formTitle').innerText = 'Add Department';
  document.getElementById('saveButton').innerText = 'Save';
}

function saveDepartment() {
  const name = document.getElementById('name').value;

  if (name === '') {
    showMessage('Name is required', 'red');
    return;
  }

  let url = '/departments';
  let method = 'POST';
  let successText = 'Department added successfully';

  if (editId !== null) {
    url = '/departments/' + editId;
    method = 'PUT';
    successText = 'Department updated successfully';
  }

  fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: name })
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        showMessage(data.error, 'red');
      } else {
        showMessage(successText, 'green');
        resetForm();
        loadDepartments();
      }
    });
}

function deleteDepartment(id) {
  if (!confirm('Are you sure you want to delete this department?')) {
    return;
  }

  fetch('/departments/' + id, { method: 'DELETE' })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        showMessage(data.error, 'red');
      } else {
        showMessage(data.message, 'green');
        loadDepartments();
      }
    });
}

loadDepartments();