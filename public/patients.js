function loadPatients() {
  fetch('/patients')
    .then(response => response.json())
    .then(data => {
      let rows = '';
      for (let i = 0; i < data.length; i++) {
        rows = rows + '<tr>' +
          '<td>' + data[i].id + '</td>' +
          '<td>' + data[i].name + '</td>' +
          '<td>' + data[i].age + '</td>' +
          '<td>' + data[i].gender + '</td>' +
          '<td>' + data[i].phone + '</td>' +
          '<td>' +
          '<a href="edit-patient.html?id=' + data[i].id + '" class="btn btn-warning btn-sm">Edit</a> ' +
          '<button class="btn btn-danger btn-sm" onclick="deletePatient(' + data[i].id + ')">Delete</button>' +
          '</td>' +
          '</tr>';
      }
      document.getElementById('patientTable').innerHTML = rows;
    });
}

function deletePatient(id) {
  if (!confirm('Are you sure you want to delete this patient?')) {
    return;
  }

  fetch('/patients/' + id, { method: 'DELETE' })
    .then(response => response.json())
    .then(data => {
      const message = document.getElementById('message');
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = data.message;
        message.style.color = 'green';
      }
      loadPatients();
    });
}

loadPatients();