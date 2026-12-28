fetch('/patients')
  .then(response => response.json())
  .then(data => {
    document.getElementById('patientCount').innerText = data.length;
  });

fetch('/doctors')
  .then(response => response.json())
  .then(data => {
    document.getElementById('doctorCount').innerText = data.length;
  });

fetch('/departments')
  .then(response => response.json())
  .then(data => {
    document.getElementById('departmentCount').innerText = data.length;
  });

fetch('/appointments')
  .then(response => response.json())
  .then(data => {
    document.getElementById('appointmentCount').innerText = data.length;

    let rows = '';
    let start = data.length - 5;
    if (start < 0) {
      start = 0;
    }

    for (let i = data.length - 1; i >= start; i--) {
      let badge = 'bg-warning text-dark';
      if (data[i].status === 'Completed') {
        badge = 'bg-success';
      }

      rows = rows + '<tr>' +
        '<td>' + data[i].patient_name + '</td>' +
        '<td>' + data[i].doctor_name + '</td>' +
        '<td>' + data[i].appointment_date.substring(0, 10) + '</td>' +
        '<td><span class="badge ' + badge + '">' + data[i].status + '</span></td>' +
        '</tr>';
    }
    document.getElementById('recentAppointments').innerHTML = rows;
  });