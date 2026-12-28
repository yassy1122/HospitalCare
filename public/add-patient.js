function addPatient() {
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

  fetch('/patients', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(patient)
  })
    .then(response => response.json())
    .then(data => {
      if (data.error) {
        message.innerText = data.error;
        message.style.color = 'red';
      } else {
        message.innerText = 'Patient added successfully';
        message.style.color = 'green';
        document.getElementById('name').value = '';
        document.getElementById('age').value = '';
        document.getElementById('phone').value = '';
      }
    });
}