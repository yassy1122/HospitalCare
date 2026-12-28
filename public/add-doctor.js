fetch('/departments')
  .then(response => response.json())
  .then(data => {
    let options = '<option value="">Select department</option>';
    for (let i = 0; i < data.length; i++) {
      options = options + '<option value="' + data[i].id + '">' + data[i].name + '</option>';
    }
    document.getElementById('department_id').innerHTML = options;
  });

function addDoctor() {
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const department_id = document.getElementById('department_id').value;
  const message = document.getElementById('message');

  if (name === '') {
    message.innerText = 'Name is required';
    message.style.color = 'red';
    return;
  }

  if (department_id === '') {
    message.innerText = 'Department is required';
    message.style.color = 'red';
    return;
  }

  const doctor = {
    name: name,
    phone: phone,
    department_id: department_id
  };

  fetch('/doctors', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(doctor)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Doctor added successfully';
        message.style.color = 'green';
        document.getElementById('name').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('department_id').value = '';
      }
    });
}