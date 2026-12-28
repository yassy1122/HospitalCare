const params = new URLSearchParams(window.location.search);
const id = params.get('id');

fetch('/departments')
  .then(response => response.json())
  .then(departments => {
    let options = '';
    for (let i = 0; i < departments.length; i++) {
      options = options + '<option value="' + departments[i].id + '">' + departments[i].name + '</option>';
    }
    document.getElementById('department_id').innerHTML = options;

    fetch('/doctors/' + id)
      .then(response => response.json())
      .then(data => {
        document.getElementById('name').value = data.name;
        document.getElementById('phone').value = data.phone;
        document.getElementById('department_id').value = data.department_id;
      });
  });

function updateDoctor() {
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

  fetch('/doctors/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(doctor)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Doctor updated successfully';
        message.style.color = 'green';
      }
    });
}