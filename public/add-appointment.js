fetch('/patients')
  .then(response => response.json())
  .then(data => {
    let options = '<option value="">Select patient</option>';
    for (let i = 0; i < data.length; i++) {
      options = options + '<option value="' + data[i].id + '">' + data[i].name + '</option>';
    }
    document.getElementById('patient_id').innerHTML = options;
  });

fetch('/doctors')
  .then(response => response.json())
  .then(data => {
    let options = '<option value="">Select doctor</option>';
    for (let i = 0; i < data.length; i++) {
      options = options + '<option value="' + data[i].id + '">' + data[i].name + '</option>';
    }
    document.getElementById('doctor_id').innerHTML = options;
  });

function addAppointment() {
  const patient_id = document.getElementById('patient_id').value;
  const doctor_id = document.getElementById('doctor_id').value;
  const appointment_date = document.getElementById('appointment_date').value;
  const reason = document.getElementById('reason').value;
  const status = document.getElementById('status').value;
  const message = document.getElementById('message');

  if (patient_id === '' || doctor_id === '' || appointment_date === '') {
    message.innerText = 'Patient, Doctor and Date are required';
    message.style.color = 'red';
    return;
  }

  const appointment = {
    patient_id: patient_id,
    doctor_id: doctor_id,
    appointment_date: appointment_date,
    reason: reason,
    status: status
  };

  fetch('/appointments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appointment)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Appointment added successfully';
        message.style.color = 'green';
        document.getElementById('patient_id').value = '';
        document.getElementById('doctor_id').value = '';
        document.getElementById('appointment_date').value = '';
        document.getElementById('reason').value = '';
        document.getElementById('status').value = 'Pending';
      }
    });
}