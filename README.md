# Bag Learning Study Activity Dashboard

## Project Overview

This project was developed as part of the Bag Learning Full Stack Internship Assessment.

The goal of the application is to provide a simple dashboard that allows study groups, students and learning activities to be managed while giving an overview of student engagement through statistics and visualisations.

The backend exposes a REST API built with FastAPI and stores data in a PostgreSQL database hosted on Supabase. The frontend was built using React and Material UI to provide a clean and responsive user interface.

---

## Main Features

The application allows users to:

- Create and manage study groups
- Create and manage students
- Record learning activities
- Track quiz scores
- View student activity statistics
- Filter activities by type
- View activity history with pagination
- View dashboard summary cards
- Sort student statistics by average quiz score
- Visualise activity trends over the last 14 days using a line chart
- Add activities directly from the dashboard
- Automatically refresh dashboard data using polling

---

## Technologies Used

### Backend

- Python
- FastAPI
- SQLAlchemy
- PostgreSQL (Supabase)
- Pydantic
- Uvicorn

### Frontend

- React 18
- Vite
- Material UI
- Axios
- React Router
- Recharts

---

## Running the Application

### Backend

Navigate to the backend folder.

```bash
cd backend
```

Create a virtual environment if necessary.

```bash
python -m venv venv
```

Activate the virtual environment.

Windows

```bash
venv\Scripts\activate
```

Install the required packages.

```bash
pip install -r requirements.txt
```

Start the FastAPI server.

```bash
uvicorn app.main:app --reload
```

The API documentation is available at:

```
http://127.0.0.1:8000/docs
```

---

### Frontend

Navigate to the frontend folder.

```bash
cd frontend
```

Install the required packages.

```bash
npm install
```

Run the development server.

```bash
npm run dev
```

The application will be available at:

```
http://localhost:5173
```

---

## Environment Variables

The backend requires the following environment variables.

```
DATABASE_URL=
API_KEY=
```

The frontend uses:

```
VITE_API_URL=http://127.0.0.1:8000
```

---

## Authentication

Protected API endpoints require an API key.

The API key should be included in the request header.

```
X-API-Key: YOUR_API_KEY
```

---

## Design Decisions

I used the Repository Pattern to separate database operations from the API routes. This made the project easier to organise and helped keep the routers focused on handling requests and validation.

For the frontend I chose Material UI because it allowed me to build a consistent interface quickly while still producing a clean and responsive dashboard.

Dashboard statistics are calculated by the database using SQL aggregation functions instead of processing the data in Python. This reduces unnecessary processing in the application and improves performance.

For the real-time update requirement, I implemented client-side polling. The dashboard automatically refreshes at regular intervals and also refreshes immediately after a new activity is added, allowing users to see updated statistics without manually refreshing the page.

---

## Future Improvements

Given more time, I would like to extend the project by:

- Supporting multiple study groups from the dashboard
- Adding search functionality for students
- Allowing users to export dashboard data
- Adding additional charts and analytics
- Replacing polling with WebSockets for more efficient real-time updates
- Adding user authentication and different user roles

---

## Reflection

This project gave me practical experience building a complete full-stack application from the database all the way through to the user interface.

The biggest challenges were designing the aggregation queries for the dashboard statistics, connecting the React frontend to the FastAPI backend, and implementing automatic dashboard updates without affecting the user experience.

Overall, the project strengthened my understanding of REST API design, SQLAlchemy, React state management and full-stack application architecture.

---

## Author

Prepared by **Ume** for the Bag Learning Full Stack Internship Assessment.