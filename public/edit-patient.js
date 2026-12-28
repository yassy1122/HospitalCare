const params = new URLSearchParams(window.location.search);
const id = params.get('id');

fetch('/patients/' + id)
  .then(response => response.json())
  .then(data => {
    document.getElementById('name').value = data.name;
    document.getElementById('age').value = data.age;
    document.getElementById('gender').value = data.gender;
    document.getElementById('phone').value = data.phone;
  });

function updatePatient() {
  const name = document.getElementById('name').value;
  const age = document.getElementById('age').value;
  const gender = document.getElementById('gender').value;
  const phone = document.getElementById('phone').value;
  const message = document.getElementById('message');

  if (name === '') {
    message.innerText = 'Name is required';
    message.style.color = 'red';
    return;
  }

  if (age < 0 || age > 120) {
    message.innerText = 'Enter a valid age';
    message.style.color = 'red';
    return;
  }

  const patient = {
    name: name,
    age: age,
    gender: gender,
    phone: phone
  };

  fetch('/patients/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Patient updated successfully';
        message.style.color = 'green';
      }
    });
}