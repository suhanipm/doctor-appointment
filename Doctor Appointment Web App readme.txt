Doctor Appointment Web App

A full-stack web application where patients can book appointments with doctors, and doctors can manage their profile and view scheduled appointments.
Built with React + TypeScript, Node.js + Express, and MongoDB.

This web app provides a simple and intuitive workflow for healthcare appointments:

 Patient Features

Register & Login

View list of doctors

View doctor details

Book an appointment (date, time, reason)

View “My Appointments”

 Doctor Features

Register & Login

Create / update doctor profile

View all appointments booked by patients

 Authentication

JWT-based login

Role-based access (Patient / Doctor)

Start the Backend
Step 1 — Open the backend folder
cd backend

Step 2 — Install dependencies
npm install

Step 3 — Create a .env file
MONGO_URI=mongodb://127.0.0.1:27017/doctor_app
JWT_SECRET=your-secret-key
PORT=5000

Step 4 — Start the server
npm run dev


Backend will start at:
 http://localhost:5000




For Patient:

Register as a patient

Login

Browse doctor list

Book appointment

View “My Appointments”

For Doctor:

Register as a doctor

Login

Create your doctor profile

View “My Schedule” to see booked appointments