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
    "name": "Nmap",
    "shortDescription": "Free and open-source network scanner.",
    "description": "Nmap is a free and open-source utility for network discovery and security auditing. It uses raw IP packets to determine what hosts are available on the network.",
    "category": "Information Gathering",
    "difficulty": "Intermediate",
    "officialWebsite": "https://nmap.org",
    "installation": {
      "linux": {
        "title": "Linux Installation",
        "steps": ["sudo apt update", "sudo apt install nmap"]
      },
      "windows": {
        "title": "Windows Installation",
        "steps": ["Download installer from https://nmap.org/download.html"]
      },
      "macOS": {
        "title": "macOS Installation",
        "steps": ["brew install nmap"]
      }
    },
    "prerequisites": ["Root/Admin privileges (for some scans)", "Network connectivity"],
    "commands": [
      {
        "title": "Basic Syn Scan",
        "command": "nmap -sS target.com",
        "description": "Performs a stealthy SYN scan."
      },
      {
        "title": "Aggressive Scan",
        "command": "nmap -A target.com",
        "description": "Enables OS detection, version detection, script scanning, and traceroute."
      }
    ],
    "commonErrors": [
      {
        "error": "You requested a scan type which requires root privileges.",
        "cause": "SYN scans (-sS) manipulate raw sockets which only administrative users can do.",
        "solution": "Run the command using sudo."
      }
    ]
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
    "title": "Bug Bounty - Initial Recon",
    "shortDescription": "Step by step recon process for bug bounty hunters.",
    "description": "A comprehensive methodology for mapping out a target's external attack surface.",
    "category": "Bug Bounty",
    "estimatedTime": "120 mins",
    "tags": ["recon", "bugbounty", "subdomains"],
    "recommendedTools": ["64d1..."], 
    "customTools": ["subfinder", "httpx"],
    "steps": [
      {
        "stepNumber": 1,
        "title": "Subdomain Enumeration",
        "description": [
          "Run subfinder to discover passive subdomains.",
          "Use amass for active and passive discovery."
        ],
        "expectedOutput": ["List of subdomains", "IP addresses"],
        "recommendedTools": ["64d1..."],
        "customTools": ["subfinder", "amass"]
      },
      {
        "stepNumber": 2,
        "title": "Live Host Probing",
        "description": [
          "Feed the subdomains into httpx to find live HTTP servers.",
          "Save the results to a file for further directory fuzzing."
        ],
        "expectedOutput": ["List of live URLs"],
        "customTools": ["httpx"]
      }
    ]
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
