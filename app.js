let base = "https://irjtyaubdnsaumkuwyig.supabase.co"
let key =  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImlyanR5YXViZG5zYXVta3V3eWlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk4NDk3NTgsImV4cCI6MjA4NTQyNTc1OH0.MxML4ZmvpsX3ZbLeODjpn_PNFhXu_7avGhN7zW7dYQ0"
let client = supabase.createClient(base , key);

async function sign() {

let name = document.getElementById("name").value
let email = document.getElementById("email").value
let pass = document.getElementById("pass").value

    const { data, error } = await client.auth.signUp({
  email: email,
  password: pass,
})
if (error) {
  alert(error.message)
  return
}

const { error: insertError } = await client
  .from('sign_in_data')
  .insert({
    email:email,
    name:name,
    password:pass

   })
   if (insertError) {
  alert(insertError.message)
  return
}
   window.location.href=`log.html`

}


async function get() {
    let pname = document.getElementById("pname").value;
    let page = document.getElementById("page").value;
    let problem = document.getElementById("problem").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;
    let doctor = document.getElementById("doctor").value; 

    const { data, error } = await client
      .from('form')
      .insert({
        patient: pname,
        age: page,
        problem: problem,
        date: date,
        time: time,
        doctor: doctor
       });

    if (error) {
        alert("Error: " + error.message);
    } else {
        alert(pname + " appointment is booked with " + doctor + " for " + problem);
        window.location.href = `index.html`;
    }
}



async function log() {
    let lpass = document.getElementById("lpass").value
let lemail = document.getElementById("lemail").value
    const { data, error } = await client.auth.signInWithPassword({
  email: lemail,
  password: lpass,
})

if (error) {
    alert(error.message)
}else{
    alert("login succcesfully")

    window.location.href = `index.html`

}
}



async function out() {
    const { error } = await client.auth.signOut()
    alert("You Log Out")
    window.location.href=`index.html`
}



async function fetc() {
 let show = document.getElementById("show")
 const { data: { user } } = await client.auth.getUser();

    if (!user) {
        alert("You must be logged in!");
        return;
    }
const { data, error } = await client
    .from('form')
    .select('*')
    .eq('user_id', user.id)

 if (error) {
 alert("Error fetching: " + error.message);
 } else {

show.innerHTML = "";


data.forEach(appointment => {
 show.innerHTML += `
<div style="border: 1px solid #5b4b8a; margin: 10px; padding: 15px; border-radius: 8px; background: #f9f9f9;">
<h2>Patient: ${appointment.patient}</h2>
<h5>Age: ${appointment.age}</h5>
<p>Problem: ${appointment.problem}</p>
<h4>Time: ${appointment.time}</h4>
<h4>Date: ${appointment.date}</h4> 
<h3>Doctor: ${appointment.doctor}</h3>
<button onclick="cancel('${appointment.id}')" 
              style="background: #ff4d4d; color: white; border: none; padding: 8px; border-radius: 4px; cursor: pointer;">
        Cancel Appointment
      </button>
</div>
`;
 });
}

}


async function cancel(appointmentId) {
    const { error } = await client
      .from('form')
      .delete()
      .eq('id', appointmentId)
      if (error) {
      alert("Error canceling: " + error.message)
    } else {
      alert("Appointment canceled successfully!")
     fetc()
    }
}
