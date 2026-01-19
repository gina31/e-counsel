document.addEventListener('DOMContentLoaded', loadAppointments);

document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const counselor = document.getElementById('counselor').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    
    if (!name || !email || !counselor || !date || !time) {
        alert('Please fill in all fields.');
        return;
    }
    
    const appointment = { name, email, counselor, date, time };
    
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(appointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    
    this.reset();
    
    loadAppointments();
    
    alert('Appointment booked successfully!');
});

function loadAppointments() {
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const list = document.getElementById('appointments');
    list.innerHTML = '';
    
    appointments.forEach((appt, index) => {
        const li = document.createElement('li');
        li.textContent = `${appt.name} - ${appt.counselor} on ${appt.date} at ${appt.time}`;
        
        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cancel';
        cancelBtn.className = 'btn';
        cancelBtn.style.marginLeft = '1rem';
        cancelBtn.onclick = () => cancelAppointment(index);
        li.appendChild(cancelBtn);
        
        list.appendChild(li);
    });
}

function cancelAppointment(index) {
    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.splice(index, 1);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    loadAppointments();
    alert('Appointment canceled.');
}