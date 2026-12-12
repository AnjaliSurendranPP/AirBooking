# AirBooking – Flight Booking System

A full-stack flight booking application developed using **Django REST Framework** and **React**. The application allows users to register, search for flights, book tickets, make simulated payments, and manage their bookings. It also includes an admin interface for managing users and flights.

## Tech Stack

### Backend
- Python
- Django
- Django REST Framework
- SQLite
- JWT Authentication
- Django Email

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router
- Bootstrap

## Features

### User Features
- User registration and login.
- JWT-based authentication.
- Admin approval required before normal users can log in.
- Search and view available flights.
- Book flights and select the number of seats.
- Simulated payment processing.
- View booking history and booking details.
- Cancel confirmed bookings.
- Receive email notifications for registration and account approval/rejection.

### Admin Features
- View pending user registrations.
- Approve or reject user accounts.
- Add, view, update, and delete flights.
- Manage flight information and availability.

### Booking Features
- Automatic calculation of booking price.
- Unique booking reference.
- Seat availability updated after successful simulated payment.
- Seats restored when a confirmed booking is cancelled.

## Project Structure

```text
AirBooking/
│
├── backend/
│   ├── accounts/
│   ├── bookings/
│   ├── flights/
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   └── ...
    ├── package.json
    └── ...
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/AnjaliSurendranPP/AirBooking.git
cd AirBooking
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the backend folder and configure the required email credentials:

```env
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password
```

Apply migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

Create an admin account:

```bash
python manage.py createsuperuser
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173/`

## Application Workflow

1. A user registers through the application.
2. The admin reviews the registration and approves or rejects the account.
3. Approved users can log in.
4. Users search for available flights.
5. Users select a flight and create a booking.
6. The payment process is simulated.
7. On successful payment, the booking is confirmed and seat availability is updated.
8. Users can view or cancel their confirmed bookings.

## Current Limitations and Future Improvements

The following features are not yet implemented:

- **Celery:** Background task processing for asynchronous email notifications.
- **Real-time Flight Status:** Integration with an external flight-status API to retrieve live flight updates.

These are planned improvements for future development.

## Notes

- The application uses SQLite for database storage.
- Payment functionality is simulated and does not process real transactions.
- Email notifications require valid SMTP credentials.
- This project was developed as a learning and technical assignment project.

## Author
   .....Anjali P P

