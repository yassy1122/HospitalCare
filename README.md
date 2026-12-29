# HospitalCare

A full-stack Hospital Management System built for the CS241 Web Development term project at Kohat University of Science and Technology (KUST).

Live Demo: https://hospitalcare-eta.vercel.app

## Description

HospitalCare helps a hospital manage its patients, doctors, departments and appointments. It has a Node.js and Express.js REST API, a PostgreSQL database, and a responsive frontend built with HTML, CSS, JavaScript and Bootstrap.

## Features

- Dashboard with totals, recent appointments and quick actions
- Full CRUD (add, view, edit, delete) for patients, doctors, departments and appointments
- Appointments show patient and doctor names using SQL JOINs
- Appointment status: Pending or Completed
- Dropdowns for choosing patient, doctor and department
- Input validation, correct status codes and error messages
- Delete confirmation, and a clear message when a record is still in use
- Responsive design for mobile and desktop

## Technologies

- Node.js, Express.js
- PostgreSQL (pg library)
- HTML, CSS, JavaScript (fetch API)
- Bootstrap 5 and Bootstrap Icons
- dotenv
- Vercel (hosting) and Neon (online PostgreSQL)

## Database Tables

- `departments` (id, name)
- `doctors` (id, name, phone, department_id)
- `patients` (id, name, age, gender, phone)
- `appointments` (id, patient_id, doctor_id, appointment_date, reason, status)

## Setup Steps

1. Install Node.js and PostgreSQL (pgAdmin 4).
2. Clone the repository and open the folder:

```
git clone https://github.com/yassy1122/HospitalCare.git
cd HospitalCare
```

3. Install packages:

```
npm install
```

4. In pgAdmin, create a database named `hospital_db` and run this SQL in the Query Tool:

```sql
CREATE TABLE departments (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL
);

CREATE TABLE doctors (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  department_id INT REFERENCES departments(id)
);

CREATE TABLE patients (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  age INT,
  gender VARCHAR(10),
  phone VARCHAR(20)
);

CREATE TABLE appointments (
  id SERIAL PRIMARY KEY,
  patient_id INT REFERENCES patients(id),
  doctor_id INT REFERENCES doctors(id),
  appointment_date DATE NOT NULL,
  reason VARCHAR(200),
  status VARCHAR(20) DEFAULT 'Pending'
);

INSERT INTO departments (name) VALUES ('OPD'), ('Cardiology'), ('Pediatrics');
```

5. Create a `.env` file in the project folder:

```
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=hospital_db
PORT=3000
```

6. Start the server:

```
node server/server.js
```

7. Open `http://localhost:3000` in the browser.

## Deployment

The app is deployed on Vercel and uses a Neon PostgreSQL database.

1. Create a Neon project and run the same table SQL in the Neon SQL Editor.
2. Push the code to GitHub and import the repository in Vercel.
3. Add an environment variable named `DATABASE_URL` with the Neon connection string.
4. Click Deploy. Vercel redeploys automatically on every push.

When `DATABASE_URL` is set, the app uses it. Otherwise it uses the local `.env` values.

## Folder Structure

```
HospitalCare
├── database     (database connection)
├── server       (server.js)
├── routes       (API routes)
├── public       (frontend: HTML, CSS, JS)
├── vercel.json  (Vercel settings)
├── .env         (not uploaded to GitHub)
└── package.json
```

## API Endpoints

### Patients

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /patients | Get all patients |
| GET | /patients/:id | Get one patient |
| POST | /patients | Add a patient |
| PUT | /patients/:id | Update a patient |
| DELETE | /patients/:id | Delete a patient |

### Doctors

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /doctors | Get all doctors with department name |
| GET | /doctors/:id | Get one doctor |
| POST | /doctors | Add a doctor |
| PUT | /doctors/:id | Update a doctor |
| DELETE | /doctors/:id | Delete a doctor |

### Departments

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /departments | Get all departments with doctor count |
| POST | /departments | Add a department |
| PUT | /departments/:id | Update a department |
| DELETE | /departments/:id | Delete a department |

### Appointments

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /appointments | Get all appointments with patient and doctor names |
| GET | /appointments/:id | Get one appointment |
| POST | /appointments | Add an appointment |
| PUT | /appointments/:id | Update an appointment |
| PUT | /appointments/:id/status | Change status (Pending or Completed) |
| DELETE | /appointments/:id | Delete an appointment |

## Status Codes Used

200 OK, 201 Created, 400 Bad Request, 404 Not Found, 500 Server Error

## Author

Muhammad Yasir (CS120242079)
BS Computer Science, Kohat University of Science and Technology (KUST)