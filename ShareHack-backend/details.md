# Backend File Details

This document explains the purpose of every file and folder currently present in the backend directory of the **ShareHack** project.

---

## Root Level Files

### 1. `server.js` (`src/server.js`)
**Purpose:** This is the main entry point of the application. It imports the express app, connects to the MongoDB database using `connectDB()`, and starts the server listening on the configured port. It also handles global uncaught exceptions and unhandled promise rejections to gracefully shut down the server in case of critical errors.

### 2. `package.json` & `package-lock.json`
**Purpose:** Manages the project's dependencies (e.g., Express, Mongoose, Zod, JWT) and defines run scripts (like `npm run dev` and `npm start`). `package-lock.json` ensures that the exact versions of dependencies are locked so that the project works consistently across different environments. We are using `"type": "module"` here to enable modern ES Modules (`import/export`).

### 3. `.env`
**Purpose:** Stores sensitive environment variables and configuration secrets that should never be pushed to version control. This includes `PORT`, `MONGO_URI`, and `JWT_SECRET`.

### 4. `.gitignore`
**Purpose:** Tells Git which files or folders to ignore when pushing code to a repository. This prevents sensitive files (like `.env`) and bulky auto-generated folders (like `node_modules`) from being committed.

---

## `src/` Directory Structure

### `app.js`
**Purpose:** This file configures the Express application. It sets up global middlewares (like `cors` and `express.json()`), imports all the different module routers, and mounts them to their respective API paths (e.g., `/api/auth`, `/api/tools`). Finally, it mounts the global error handling middlewares.

### `config/`
- **`env.js`**: Parses and exports the variables from the `.env` file, ensuring the rest of the application can safely import configuration values without calling `process.env` everywhere.
- **`db.js`**: Contains the logic to connect to the MongoDB database using Mongoose.

### `models/` (Data Layer)
*Purpose:* Defines the Mongoose schemas and database models. These represent how data is structured in MongoDB.
- **`user.js`**: Defines users, their roles, passwords, and their bookmarks arrays. Contains a pre-save hook for hashing passwords.
- **`tool.js`**: Defines community and official cybersecurity tools (name, commands, categories).
- **`playbook.js`**: Defines structured methodologies (playbooks).
- **`strategy.js`**: Defines user-created custom strategies.

### `validations/`
*Purpose:* Contains Zod schemas used to strictly validate incoming JSON payloads from the frontend before they reach the database.
- **`auth.validation.js`**: Validates registration, login, and profile update payloads.
- **`tool.validation.js`**, **`playbook.validation.js`**, **`strategy.validation.js`**: Validates the payloads for creating and updating resources.

### `controllers/` (Logic Layer)
*Purpose:* Handles incoming HTTP requests, passes data to the validation and service layers, and sends the final HTTP response (e.g., `200 OK` or `400 Bad Request`).
- **`auth.controller.js`**: Handles login/registration parsing.
- **`tool.controller.js`**, **`playbook.controller.js`**, **`strategy.controller.js`**: Maps CRUD requests to the respective services.
- **`bookmark.controller.js`**: Handles adding/removing items from a user's bookmark arrays.
- **`search.controller.js`**: Handles the global search logic.
- **`admin.controller.js`**: Handles admin-specific tasks like fetching stats and moderating content.

### `services/` (Business Logic Layer)
*Purpose:* Keeps the controllers clean by handling the actual database queries, complex logic, and ownership verification.
- **`auth.service.js`**: Handles user creation, password checking, and database queries for users.
- **`tool.service.js`**, **`playbook.service.js`**, **`strategy.service.js`**: Performs the Mongoose `find()`, `create()`, and `findByIdAndUpdate()` operations, checking for things like slug uniqueness.

### `routes/` (Routing Layer)
*Purpose:* Defines the actual API endpoints (URLs) and maps them to the corresponding controller functions.
- **`auth.routes.js`**, **`tool.routes.js`**, **`playbook.routes.js`**, **`strategy.routes.js`**: Define the standard CRUD endpoints.
- **`bookmark.routes.js`**, **`search.routes.js`**, **`admin.routes.js`**: Define the module-specific endpoints.

### `middleware/`
*Purpose:* Functions that run *between* the request and the controller.
- **`auth.middleware.js`**: Contains the `protect` function to verify JWT tokens and block unauthenticated users, as well as `optionalAuth` for public routes that behave differently if logged in.
- **`role.middleware.js`**: Contains the `authorize('admin')` function to block non-admins from sensitive routes.
- **`errorHandler.js`**: Catches errors thrown anywhere in the application and formats them into a clean JSON response instead of crashing the server or sending raw HTML stack traces.

### `utils/`
*Purpose:* Reusable helper functions.
- **`generateToken.js`**: A helper function that takes a User ID and signs a JSON Web Token (JWT) using the `JWT_SECRET`.
