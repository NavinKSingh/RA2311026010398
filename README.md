# Campus Hiring Evaluation - Backend Project

## Overview

This project implements a Vehicle Maintenance Scheduler using Node.js.
It fetches data from external APIs, applies optimization logic, logs activities using middleware, and triggers notifications for selected tasks.

---

## Tech Stack

* Node.js
* Express.js
* Axios

---

## Features

* Secure API integration using Bearer Token
* Fetch depots and vehicles data
* Apply Knapsack Algorithm to maximize impact
* Logging middleware for tracking requests
* Notification system for scheduled tasks

---

## Project Structure

```
project-root/
│── server.js
│── package.json
│── logging_middleware/
│     └── logger.js
│── notification_app_be/
│     └── notify.js
│── notification_system_design.md
```

---

## Setup Instructions

### Install Dependencies

```
npm init -y
npm install express axios
```

### Run Server

```
node server.js
```

Server runs at:

```
http://localhost:3000
```

---

## Authentication

This project uses Bearer Token for API access.

Example:

```
Authorization: Bearer <your_token>
```

---

## API Endpoints

### Test Route

```
GET /
```

Response:

```
Working with logging
```

---

### Schedule Optimization

```
GET /schedule
```

### Process Flow

1. Fetch depots data
2. Fetch vehicle tasks
3. Apply knapsack algorithm
4. Select optimal tasks
5. Trigger notifications
6. Return response

---

## Algorithm Used

Knapsack Algorithm (0/1)

* Objective: maximize impact
* Constraint: mechanic hours

---

## Sample Output

```
[
  {
    "depotId": 1,
    "totalImpact": 120,
    "selectedTasks": [...]
  }
]
```

---

## Logging Middleware

All incoming requests are logged.

Example:

```
GET /schedule
```

---

## Notes

* Token is required for API calls
* No database is used
* Same tasks may appear in multiple depots

---

## Future Improvements

* Unique task assignment per depot
* Database integration
* Performance optimization

---

## Author

Navin Kumar Singh

---

## Conclusion

This project demonstrates backend development with API integration, middleware usage, and optimization algorithms.
