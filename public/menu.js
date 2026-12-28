const header = '<div class="top-header">' +
  '<div class="brand"><i class="bi bi-heart-pulse-fill"></i> HospitalCare</div>' +
  '<div class="user"><i class="bi bi-person-circle"></i> Admin</div>' +
  '</div>';

const menu = '<div class="side-menu">' +
  '<a href="index.html" id="menuDashboard"><i class="bi bi-speedometer2"></i> Dashboard</a>' +
  '<a href="patients.html" id="menuPatients"><i class="bi bi-people"></i> Patients</a>' +
  '<a href="doctors.html" id="menuDoctors"><i class="bi bi-heart-pulse"></i> Doctors</a>' +
  '<a href="departments.html" id="menuDepartments"><i class="bi bi-building"></i> Departments</a>' +
  '<a href="appointments.html" id="menuAppointments"><i class="bi bi-calendar-check"></i> Appointments</a>' +
  '</div>';

const page = window.location.pathname;
let active = 'menuDashboard';

if (page.includes('patient')) {
  active = 'menuPatients';
}
if (page.includes('doctor')) {
  active = 'menuDoctors';
}
if (page.includes('department')) {
  active = 'menuDepartments';
}
if (page.includes('appointment')) {
  active = 'menuAppointments';
}

document.body.insertAdjacentHTML('afterbegin', header + menu);
document.getElementById(active).classList.add('active');