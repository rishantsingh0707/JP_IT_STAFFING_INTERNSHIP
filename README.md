# JP IT STAFFING LLC - Job Application Automation

## Overview

This project is a Node.js and Express.js application that automates a basic job application workflow.

The application performs the following steps:

1. Searches for job listings from the configured data source.
2. Filters jobs based on the provided keyword.
3. Extracts recruiter email addresses.
4. Sends an application email with the candidate's resume attached.
5. Returns the automation result as a JSON response.

---

## Tech Stack

* Node.js
* Express.js
* Nodemailer
* JavaScript (ES Modules)
* Dotenv

---

## Project Structure

```text
src/
│
├── index.js
│
├── controllers/
│      automationController.js
│
├── routes/
│      automation.js
│
├── services/
│      searchJobs.js
│      extractEmails.js
│      sendEmail.js
│
├── output/
│      jobs.json
│
└── resume/
       Resume.pdf
```

---

## Installation

Clone the repository.

```bash
git clone <repository-url >
```

Navigate to the project.

```bash
cd <project-folder>
```

Install dependencies.

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the project root.

```env
PORT=3000

EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
```

**Note:** Gmail requires an App Password instead of your regular account password.

---

## Running the Application

Start the server.

```bash
npm start
```

The server will run on:

```text
http://localhost:3000
```

---

## API Endpoint

### Run Automation

**POST**

```text
/api/run
```

### Sample Request

```json
{
    "keyword": "Java Developer",
    "contract": true,
    "resumePath": "./src/resume/Resume.pdf"
}
```

---

## Sample Success Response

```json
{
    "success": true,
    "totalJobs": 1,
    "recruiterEmails": 1,
    "emailsSent": 1,
    "failed": []
}
```

---

## Workflow

1. Receive the automation request.
2. Search available job data.
3. Filter matching jobs.
4. Extract recruiter email addresses.
5. Validate email addresses.
6. Attach the candidate's resume.
7. Send an application email.
8. Return the execution result.

---

## Current Implementation

The project demonstrates the complete email automation workflow using Express.js and Nodemailer.

The job search module currently reads from a local data source (`jobs.json`) to simulate search results. The application is structured so that this module can be replaced with another approved job source without affecting the rest of the system.

---

## Dependencies

* express
* dotenv
* nodemailer

Install them with:

```bash
npm install express dotenv nodemailer
```

---

## Future Improvements

* Connect to an approved job data source.
* Add request validation.
* Store application history in a database.
* Support multiple resume templates.
* Schedule automated job searches.
* Add authentication for API access.

---

## Author

**Rishant**
