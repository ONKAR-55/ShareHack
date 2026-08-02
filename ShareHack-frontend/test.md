# ShareHack Frontend Manual Testing Guide

This document outlines the step-by-step procedures to manually verify the functionality of the ShareHack frontend application, ensuring it interacts correctly with the backend APIs.

## 1. Authentication & Session Management
- **Registration**: Navigate to `/register`. Fill in the registration form with valid data (e.g., username, email, password) and submit. Verify that you are redirected to the login page or automatically logged in.
- **Login**: Navigate to `/login`. Use the credentials created above to log in. Verify that you are redirected to the home page or dashboard and that the navigation bar updates to show your user avatar.
- **Session Persistence**: Refresh the page after logging in. Verify that you remain logged in and your user context (avatar, name) is still visible.
- **Logout**: Click the "Logout" button in the user dropdown menu. Verify that you are redirected to the home page and the navigation bar shows "Login" and "Get Started" buttons.

## 2. Public Pages & Listings
- **Home Page (`/`)**: Verify that the hero section, featured categories, and recent community additions are rendering correctly and that dynamic numbers (e.g., total tools) load from the backend if available.
- **Tools List (`/tools`)**: Verify that the grid displays tools fetched from the backend. Test the search bar and category filters to ensure they filter the list correctly.
- **Playbooks List (`/playbooks`)**: Verify that the grid displays playbooks. Test the search and filter functionalities.
- **Strategies List (`/strategies`)**: Verify that the strategies list renders correctly with data from the backend. Test filtering by categories.

## 3. Detail Pages
- **Tool Detail (`/tools/:slug`)**: Click on any tool card. Verify that the detail page displays the tool's name, description, tags, features, and pricing. Verify the "Visit Site" link works. Test the bookmark toggle if logged in.
- **Playbook Detail (`/playbooks/:slug`)**: Click on any playbook card. Verify that the playbook's title, description, and individual steps are rendered correctly. Verify the progress tracker works as steps are completed.
- **Strategy Detail (`/strategies/:slug`)**: Click on a strategy card. Verify that its combined playbook and tool references or descriptions load correctly.

## 4. User Profile & Management (Requires Login)
Navigate to the user profile dashboard (`/profile`). Verify the following tabs:
- **Overview**: Check that user stats (joined date, role) and recent activity are accurate.
- **My Tools**: Verify it lists tools submitted by the current user. Verify that pending/approved/rejected statuses match the backend state.
- **My Playbooks**: Verify it lists playbooks submitted by the user.
- **My Strategies**: Verify it lists strategies created by the user.
- **Bookmarks**: Verify it lists bookmarked tools, playbooks, and strategies. Un-bookmark an item and verify it is removed from the list.
- **Settings**: Update profile information (e.g., bio, username). Submit the form and verify a success message appears. Check that the new data persists on page reload.

## 5. Admin Panel (Requires Admin Role)
Log in with an administrator account (e.g., `role: 'admin'`) and navigate to the admin dashboard (`/admin`). Verify the following tabs:
- **Dashboard (`/admin/dashboard`)**: Verify that aggregate statistics (Total Users, Playbooks, Tools, Pending Reviews) load accurately.
- **Manage Users (`/admin/users`)**: Verify the table of users loads. Test the "Suspend Account" and "Delete" actions (ensure confirmation dialogs work). Verify you can click a user to view their detailed profile (`/admin/users/:id`).
- **Manage Tools (`/admin/tools`)**: Verify the table of all tools loads. Test the "Approve" and "Reject" actions on pending tools.
- **Manage Playbooks (`/admin/playbooks`)**: Verify the table of all playbooks loads. Test the "Approve", "Reject", and "Delete" actions.

## 6. Forms and Submissions (Requires Login)
- **Submit Tool (`/create-tool` / `/submit-tool`)**: Fill in the submission form for a new tool. Provide all required fields. Submit the form and verify you receive a success notification. Verify the tool appears in your "My Tools" tab as "Pending".
- **Submit Playbook (`/create-playbook`)**: Fill in the submission form with steps and details. Submit the form and verify the new playbook appears in "My Playbooks" as "Pending".

## 7. Error Handling & Edge Cases
- **404 Not Found**: Navigate to a non-existent route (e.g., `/does-not-exist`). Verify the custom 404 page is displayed.
- **Item Not Found**: Navigate to a detail page with an invalid slug (e.g., `/tools/invalid-slug-123`). Verify a "Tool not found" message is shown.
- **Unauthorized Access**: While logged out, try to navigate directly to `/profile` or `/admin`. Verify you are redirected to the login page.
