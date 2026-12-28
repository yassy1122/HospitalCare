function loadAppointments() {
  fetch('/appointments')
    .then(response => response.json())
    .then(data => {
      let rows = '';
      for (let i = 0; i < data.length; i++) {
        let badge = 'bg-warning text-dark';
        let statusButton = '<button class="btn btn-success btn-sm" onclick="changeStatus(' + data[i].id + ', \'Completed\')">Mark Completed</button> ';

        if (data[i].status === 'Completed') {
          badge = 'bg-success';
          statusButton = '<button class="btn btn-secondary btn-sm" onclick="changeStatus(' + data[i].id + ', \'Pending\')">Mark Pending</button> ';
        }

        rows = rows + '<tr>' +
          '<td>' + data[i].id + '</td>' +
          '<td>' + data[i].patient_name + '</td>' +
          '<td>' + data[i].doctor_name + '</td>' +
          '<td>' + data[i].appointment_date.substring(0, 10) + '</td>' +
          '<td>' + data[i].reason + '</td>' +
          '<td><span class="badge ' + badge + '">' + data[i].status + '</span></td>' +
          '<td>' +
          statusButton +
          '<a href="edit-appointment.html?id=' + data[i].id + '" class="btn btn-warning btn-sm">Edit</a> ' +
          '<button class="btn btn-danger btn-sm" onclick="deleteAppointment(' + data[i].id + ')">Delete</button>' +
          '</td>' +
          '</tr>';
      }
      document.getElementById('appointmentTable').innerHTML = rows;
    });
}

function changeStatus(id, status) {
  fetch('/appointments/' + id + '/status', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status: status })
  })
    .then(response => response.json())
    .then(data => {
      const message = document.getElementById('message');
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Status changed to ' + status;
        message.style.color = 'green';
      }
      loadAppointments();
    });
}

function deleteAppointment(id) {
  if (!confirm('Are you sure you want to delete this appointment?')) {
    return;
  }

  fetch('/appointments/' + id, { method: 'DELETE' })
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
      loadAppointments();
    });
}

loadAppointments();