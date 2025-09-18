# FinTrack UI  React Frontend

![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

This repository contains the frontend user interface for **FinTrack**, a modern full-stack financial tracker application. This application is built with React and Vite, and it communicates with a separate, microservices-based Java backend.

The primary goal of this UI is to provide a clean, responsive, and intuitive interface for users to manage their personal finances.

---
## Screenshot

---
## Features

The current implementation includes the core user authentication flow:
-   **User Registration:** A public-facing form to create a new user account.
-   **User Login:** A form to authenticate and receive a JSON Web Token (JWT).
-   **JWT Authentication:** All subsequent API requests are automatically authenticated using the JWT.
-   **Protected Routes:** Client-side routing logic that prevents unauthenticated users from accessing protected pages.
-   **User Profile:** A protected page that fetches and displays the logged-in user's information.

---
## Technologies Used

* **React:** A modern JavaScript library for building user interfaces.
* **Vite:** A next-generation frontend tooling system for fast development and optimized builds.
* **React Router:** For declarative, client-side routing.
* **Axios:** A promise-based HTTP client for making API calls to the backend.

---
## Getting Started

To run this project locally, you will need to have Node.js and npm installed.

### Prerequisites

* Node.js (LTS version recommended)
* The [FinTrack Backend](https//github.com/your-username/fintrak) services must be running.

### Installation & Usage

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/fintrak-ui.git](https://github.com/your-username/fintrak-ui.git)
    cd fintrak-ui
    ```
2.  **Install dependencies:**
    ```bash
    npm install
    ```
3.  **Run the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

---
## API Backend

This frontend application is designed to work with the **FinTrack Java Microservices Backend**. Please ensure the backend services (especially the API Gateway) are running before starting this application. The backend repository can be found here: [https://github.com/your-username/fintrak](https://github.com/your-username/fintrak)