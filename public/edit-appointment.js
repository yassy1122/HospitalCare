const params = new URLSearchParams(window.location.search);
const id = params.get('id');

fetch('/patients')
  .then(response => response.json())
  .then(patients => {
    let options = '';
    for (let i = 0; i < patients.length; i++) {
      options = options + '<option value="' + patients[i].id + '">' + patients[i].name + '</option>';
    }
    document.getElementById('patient_id').innerHTML = options;

    fetch('/doctors')
      .then(response => response.json())
      .then(doctors => {
        let doctorOptions = '';
        for (let i = 0; i < doctors.length; i++) {
          doctorOptions = doctorOptions + '<option value="' + doctors[i].id + '">' + doctors[i].name + '</option>';
        }
        document.getElementById('doctor_id').innerHTML = doctorOptions;

        fetch('/appointments/' + id)
          .then(response => response.json())
          .then(data => {
            document.getElementById('patient_id').value = data.patient_id;
            document.getElementById('doctor_id').value = data.doctor_id;
            document.getElementById('appointment_date').value = data.appointment_date.substring(0, 10);
            document.getElementById('reason').value = data.reason;
            document.getElementById('status').value = data.status;
          });
      });
  });

function updateAppointment() {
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

  fetch('/appointments/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(appointment)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Appointment updated successfully';
        message.style.color = 'green';
      }
    });
}