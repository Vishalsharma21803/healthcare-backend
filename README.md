# Healthcare Backend 

This project is a backend system for a healthcare application. It uses Node.js, Express, and MongoDB, and implements secure authentication, patient and doctor management, and patient-doctor mapping.

## Features & Implementations

- **Authentication (JWT-based):** Register, login, and role-based access control (admin, doctor, patient).
- **Patient Management:** CRUD operations for patients, linked to authenticated users.
- **Doctor Management:** CRUD operations for doctors, with access control.
- **Patient-Doctor Mapping:** Assign doctors to patients, view mappings, and remove assignments.
- **Role-based Authorization:** Only users with the correct role can access specific endpoints.
- **Environment Variables:** Sensitive data is stored in `.env` (see below for example).

## API Endpoints & Access Control

### 1. Authentication APIs
| Endpoint                   | Method | Access         | Description                       |
|---------------------------|--------|---------------|-----------------------------------|
| /api/auth/register        | POST   | Public        | Register a new user               |
| /api/auth/login           | POST   | Public        | Log in and get JWT token          |

### 2. Patient Management APIs
| Endpoint                   | Method | Access         | Description                       |
|---------------------------|--------|---------------|-----------------------------------|
| /api/patients/            | POST   | Authenticated | Add a new patient                 |
| /api/patients/            | GET    | Authenticated | Get all patients for user         |
| /api/patients/:id         | GET    | Authenticated | Get patient by ID                 |
| /api/patients/:id         | PUT    | Authenticated | Update patient details            |
| /api/patients/:id         | DELETE | Authenticated | Delete a patient                  |

### 3. Doctor Management APIs
| Endpoint                   | Method | Access         | Description                       |
|---------------------------|--------|---------------|-----------------------------------|
| /api/doctors/             | POST   | Admin, Doctor | Add a new doctor                  |
| /api/doctors/             | GET    | Authenticated | Get all doctors                   |
| /api/doctors/:id          | GET    | Authenticated | Get doctor by ID                  |
| /api/doctors/:id          | PUT    | Admin, Doctor | Update doctor details             |
| /api/doctors/:id          | DELETE | Admin         | Delete a doctor                   |

### 4. Patient-Doctor Mapping APIs
| Endpoint                   | Method | Access         | Description                       |
|---------------------------|--------|---------------|-----------------------------------|
| /api/mappings/            | POST   | Authenticated | Assign doctor to patient          |
| /api/mappings/            | GET    | Authenticated | Get all patient-doctor mappings   |
| /api/mappings/:patient_id | GET    | Authenticated | Get doctors for a patient         |
| /api/mappings/:id         | DELETE | Authenticated | Remove doctor from patient        |

## How to Run & Test

1. **Clone the repository:**
   ```bash
   git clone <your-repo-url>
   cd healthcare-backend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Set up environment variables:**
   Create a `.env` file in the root directory. Example:
   ```env
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.rk8x22p.mongodb.net/
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ```
   **Do not commit your real credentials to GitHub!**
4. **Start the server:**
   ```bash
   node server.js
   ```
5. **Test APIs:**
   Use Postman or similar tools. For protected routes, add:
   ```
   Authorization: Bearer <your_jwt_token>
   ```

## Example .env File
```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.rk8x22p.mongodb.net/
JWT_SECRET=your_jwt_secret_key
PORT=5000
```


## Notes
- Do **not** commit your `.env` file or sensitive credentials to GitHub.
- For any questions or improvements, feel free to open an issue or pull request.
