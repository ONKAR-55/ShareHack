# ShareHack API Testing Guide

This document lists all the available backend routes along with the necessary information to test them manually (e.g., using Postman).

**Base URL**: `http://localhost:5000`

---

## 1. Authentication Endpoints

### Register User
- **URL:** `/api/auth/register`
- **Method:** `POST`
- **Description:** Register a new user account.
- **Body (JSON):**
  ```json
  {
    "username": "hacker101",
    "email": "hacker101@test.com",
    "password": "password123"
  }
  ```

### Login User
- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Description:** Authenticate an existing user and get a JWT token.
- **Body (JSON):**
  ```json
  {
    "email": "hacker101@test.com",
    "password": "password123"
  }
  ```
- *Note: Save the `token` from the response. You will need to add it to the `Authorization` header as `Bearer <token>` for all protected routes below.*

### Get My Profile
- **URL:** `/api/auth/me`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Get the currently logged-in user's profile details.

### Update Profile
- **URL:** `/api/auth/profile`
- **Method:** `PATCH`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "bio": "Cybersecurity enthusiast"
  }
  ```

### Change Password
- **URL:** `/api/auth/change-password`
- **Method:** `PATCH`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "currentPassword": "password123",
    "newPassword": "newpassword123"
  }
  ```

---

## 2. Tools Endpoints

### Create Tool
- **URL:** `/api/tools`
- **Method:** `POST`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "name": "Nmap Scanner",
    "shortDescription": "Network discovery tool",
    "category": "Information Gathering",
    "commands": [{ "title": "Scan Target", "command": "nmap target.com" }]
  }
  ```

### Get All Tools
- **URL:** `/api/tools`
- **Method:** `GET`
- **Description:** Fetch all tools (public).

### Get Tool by Slug
- **URL:** `/api/tools/nmap-scanner`
- **Method:** `GET`
- **Description:** Fetch a specific tool by its auto-generated slug (public).

### Update Tool
- **URL:** `/api/tools/:id`
- **Method:** `PATCH`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Update an existing tool. Only the creator or an Admin can perform this.

### Delete Tool
- **URL:** `/api/tools/:id`
- **Method:** `DELETE`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Delete a tool. Only the creator or an Admin can perform this.

---

## 3. Playbooks Endpoints

### Create Playbook
- **URL:** `/api/playbooks`
- **Method:** `POST`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "title": "Basic Web App Recon",
    "shortDescription": "Step by step recon process",
    "category": "Web Application"
  }
  ```

### Get All Playbooks
- **URL:** `/api/playbooks`
- **Method:** `GET`

### Get Playbook by Slug
- **URL:** `/api/playbooks/:slug`
- **Method:** `GET`

### Update / Delete Playbook
- **URLs:** `/api/playbooks/:id`
- **Methods:** `PATCH`, `DELETE`
- **Headers:** `Authorization: Bearer <token>`

---

## 4. Strategies Endpoints

### Create Strategy
- **URL:** `/api/strategies`
- **Method:** `POST`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "title": "My Bug Bounty Workflow",
    "shortDescription": "My personal methodology",
    "category": "Bug Bounty",
    "visibility": "Public",
    "steps": [{ "stepNumber": 1, "title": "Subdomain Enumeration" }]
  }
  ```

### Get All Strategies
- **URL:** `/api/strategies`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>` (Optional - will show private ones if they belong to you)

### Get Strategy by Slug
- **URL:** `/api/strategies/:slug`
- **Method:** `GET`

### Update / Delete Strategy
- **URLs:** `/api/strategies/:id`
- **Methods:** `PATCH`, `DELETE`
- **Headers:** `Authorization: Bearer <token>`

---

## 5. Bookmarks Endpoints

### Get My Bookmarks
- **URL:** `/api/bookmarks`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`
- **Description:** Gets all populated tools, playbooks, and strategies that you have saved.

### Add Bookmark
- **URL:** `/api/bookmarks/:type/:id` (e.g. `/api/bookmarks/tools/64d1...`)
- **Method:** `POST`
- **Headers:** `Authorization: Bearer <token>`

### Remove Bookmark
- **URL:** `/api/bookmarks/:type/:id`
- **Method:** `DELETE`
- **Headers:** `Authorization: Bearer <token>`

---

## 6. Search Endpoint

### Global Search
- **URL:** `/api/search?q=keyword` (e.g. `/api/search?q=nmap`)
- **Method:** `GET`
- **Description:** Performs a global regex search across Tools, Playbooks, and Strategies.

---

## 7. Admin Endpoints (Requires Admin Role)

*Note: You must login with a user account whose role is manually changed to `admin` in MongoDB to use these routes.*

### Get Dashboard Stats
- **URL:** `/api/admin/stats`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`

### List All Users
- **URL:** `/api/admin/users`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`

### Update/Deactivate User
- **URL:** `/api/admin/users/:id`
- **Method:** `PATCH`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "role": "admin",
    "isActive": false
  }
  ```

### Delete User
- **URL:** `/api/admin/users/:id`
- **Method:** `DELETE`
- **Headers:** `Authorization: Bearer <token>`

### Get Pending Content
- **URL:** `/api/admin/pending-content`
- **Method:** `GET`
- **Headers:** `Authorization: Bearer <token>`

### Update Content Status (Approve/Reject)
- **URL:** `/api/admin/content/:type/:id/status` (e.g. `/api/admin/content/tools/64d.../status`)
- **Method:** `PATCH`
- **Headers:** `Authorization: Bearer <token>`
- **Body (JSON):**
  ```json
  {
    "status": "Approved"
  }
  ```
