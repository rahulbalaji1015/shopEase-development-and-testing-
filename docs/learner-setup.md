# ShopEase E-Commerce – Learner Setup Guide

This document explains how to set up, run, and verify the ShopEase E-Commerce application on a local machine.

Follow the steps in the given order to configure the development environment and start the application successfully.

---

## 1. System Requirements

Before starting, ensure your computer meets the following requirements.

| Requirement | Recommended |
| --- | --- |
| Operating System | Windows 10 or Windows 11 |
| RAM | Minimum 4 GB (8 GB recommended) |
| Processor | Intel i3 or equivalent |
| Disk Space | At least 2 GB free |
| Code Editor | Visual Studio Code |
| Version Control | Git |
| Runtime Environment | Node.js LTS |
| Package Manager | npm |
| Browser | Google Chrome, Microsoft Edge, or Firefox |
| Internet | Required for initial setup and dependency installation |

### Required Software

Install the following software before proceeding:

- Git
- Node.js (LTS version)
- Visual Studio Code
- A modern web browser

---

## 2. Git Installation

Git is a version control system used to download the project from GitHub and manage source code changes.

### Step 1: Download Git

1. Visit <https://git-scm.com/downloads>
2. Select Windows.
3. Download the Git installer.
4. Run the installer.
5. Follow the installation wizard using the recommended settings.

### Step 2: Verify Git Installation

Open PowerShell or the VS Code terminal and execute:

```powershell
git --version
```

Expected output (version may differ):

```text
git version 2.x.x
```

If the version appears, Git has been installed successfully.

---

## 3. Node.js Installation

Node.js provides the runtime environment required to execute the backend application and frontend development tools.

### Step 1: Download Node.js

1. Visit <https://nodejs.org/>
2. Download the current LTS version.
3. Run the installer.
4. Accept the license agreement.
5. Keep the recommended installation settings.
6. Complete the installation.

### Step 2: Verify Node.js Installation

Open a new PowerShell terminal and execute:

```powershell
node --version
```

Check the npm version:

```powershell
npm --version
```

Both commands should display installed version numbers.

Example:

```text
v24.x.x
11.x.x
```

**Note:** Use a Node.js version supported by the project's dependencies.

---

## 4. Clone GitHub Repository

Cloning downloads the ShopEase E-Commerce source code from GitHub to your local computer.

### Step 1: Open the GitHub Repository

Navigate to the ShopEase E-Commerce GitHub repository.

Copy the HTTPS repository URL using the **Code → HTTPS** option.

Example URL:

```text
https://github.com/USERNAME/ShopEase-Ecommerce.git
```

Replace the example URL with the actual repository URL.

### Step 2: Open PowerShell

Navigate to the folder where you want to store the project.

Example:

```powershell
cd Desktop
```

### Step 3: Clone the Repository

Execute:

```powershell
git clone https://github.com/USERNAME/ShopEase-Ecommerce.git
```

### Step 4: Navigate into the Project

```powershell
cd ShopEase-Ecommerce
```

### Step 5: Open the Project in VS Code

```powershell
code .
```

The complete project should now be available in Visual Studio Code.

---

## 5. Install Backend Dependencies

The backend handles API requests, business logic, product management, and order processing.

### Step 1: Navigate to the Backend Folder

Open a VS Code terminal and execute:

```powershell
cd backend
```

### Step 2: Install Dependencies

Execute:

```powershell
npm install
```

This command reads the backend `package.json` file and installs the required packages.

### Step 3: Verify Installation

Check whether the `node_modules` folder has been created.

```powershell
Test-Path .\node_modules
```

Expected output:

```text
True
```

**Important:** Do not manually install individual packages unless required. The project's `package.json` and lockfile define the dependencies.

---

## 6. Install Frontend Dependencies

The frontend provides the user interface for browsing products, managing the shopping cart, and placing orders.

### Step 1: Open Another Terminal

Keep the backend terminal available.

Open a second terminal in VS Code.

### Step 2: Change to the Frontend Directory

From the project root, execute:

```powershell
cd frontend
```

### Step 3: Install Dependencies

Execute:

```powershell
npm install
```

This installs React, Vite, TypeScript, and the other dependencies specified by the frontend project.

### Step 4: Verify Installation

```powershell
Test-Path .\node_modules
```

Expected output:

```text
True
```

---

## 7. Configure Environment Variables

Environment variables store configuration values required by the application.

They help separate application configuration from source code.

### Step 1: Check the Backend Configuration

Navigate to the backend folder.

Check whether the project contains an environment example file:

```powershell
Get-ChildItem -Force .env*
```

If the project provides a `.env.example` file, create a local `.env` file:

```powershell
Copy-Item .env.example .env
```

Open the `.env` file and configure the values according to the project requirements.

Example:

```env
PORT=3000
NODE_ENV=development
```

**Important:** The values above are examples. Use the actual variable names and values required by the backend source code.

### Step 2: Check Frontend Environment Variables

Navigate to the frontend folder:

```powershell
cd ..\frontend
```

Check for environment example files:

```powershell
Get-ChildItem -Force .env*
```

If an example file exists, copy it:

```powershell
Copy-Item .env.example .env
```

Example Vite configuration:

```env
VITE_API_URL=http://localhost:3000/api
```

Replace the example URL with the actual backend API base URL configured in the project.

### Environment Variable Guidelines

- Never upload `.env` files containing secrets to GitHub.
- Keep `.env.example` files for documenting required variables.
- Do not expose private API keys or credentials in frontend environment variables.
- Restart the relevant development server after changing environment variables.

If the project does not require environment variables, this step can be skipped.

---

## 8. Start Backend

The backend must be running before the frontend can communicate with its APIs.

### Step 1: Open a Backend Terminal

Navigate to the backend folder:

```powershell
cd backend
```

### Step 2: Start the Development Server

Check the scripts available in `backend/package.json`.

Run the configured development script. For example, if the project defines a `dev` script:

```powershell
npm run dev
```

### Step 3: Verify Backend Startup

Check the terminal output.

The backend should display a startup message indicating that the server is listening on its configured port.

Example:

```text
Server running on port 3000
```

The actual port and startup message depend on the project configuration.

**Important:** Keep this terminal running while using the application.

---

## 9. Start Frontend

The frontend development server provides the browser interface.

### Step 1: Open a New Terminal

Do not stop the backend server.

Open another terminal in VS Code.

### Step 2: Navigate to the Frontend Folder

```powershell
cd frontend
```

### Step 3: Start the Frontend Development Server

Check the scripts in `frontend/package.json`.

If the project defines a `dev` script, execute:

```powershell
npm run dev
```

### Step 4: Open the Application

Vite will display a local development URL in the terminal.

Example:

```text
Local: http://localhost:5173/
```

Open the displayed URL in your browser.

**Important:** Use the URL shown in your terminal. The port may differ depending on the project configuration.

---

## 10. Verify the Application

After starting both servers, verify that the application works correctly.

### 10.1 Verify Backend Health

Open the browser and navigate to the backend health endpoint.

Example:

```text
http://localhost:3000/api/health
```

Expected result:

- The endpoint should return a successful response.
- The backend server should remain active.

Use the actual backend port and route configured in the project.

### 10.2 Verify Product Listing

Open the application in your browser.

Check whether:

- The homepage loads successfully.
- Products are displayed.
- Product names and prices are visible.
- Product information is retrieved from the backend.

### 10.3 Verify Shopping Cart

Perform the following operations:

1. Select a product.
2. Add it to the cart.
3. Increase the product quantity.
4. Decrease the product quantity.
5. Remove the product from the cart.
6. Verify that the cart total updates correctly.

### 10.4 Verify Checkout

Perform the checkout process.

Check whether:

- The checkout action works.
- The order is submitted successfully.
- The application displays the order confirmation.
- The backend processes the order correctly.
- Product stock is updated when applicable.

### 10.5 Verify API Endpoints

Use a browser, Postman, or another API client to test the available endpoints.

Example endpoints (verify against the actual API implementation):

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/products` | Retrieve products |
| POST | `/api/products` | Create a product |
| PUT | `/api/products/:id` | Update a product |
| DELETE | `/api/products/:id` | Delete a product |
| GET | `/api/orders` | Retrieve orders |
| POST | `/api/orders` | Create an order |

For POST, PUT, and DELETE requests, use an API client such as Postman or an appropriate automated test.

---

## 11. Troubleshooting

This section explains common setup and execution problems.

### Problem 1: `git` is not recognized

**Error:**

```text
git is not recognized as an internal or external command
```

**Solution:**

1. Verify that Git is installed.
2. Close and reopen PowerShell or VS Code.
3. Check that Git was added to the system PATH.
4. Run:

```powershell
git --version
```

### Problem 2: `node` or `npm` is not recognized

**Solution:**

1. Verify Node.js installation.
2. Restart the terminal.
3. Check the system PATH.
4. Run:

```powershell
node --version
npm --version
```

### Problem 3: Dependency Installation Fails

**Possible causes:**

- Internet connection problems.
- Incorrect Node.js version.
- Dependency conflicts.
- Invalid package configuration.

**Solution:**

Check the Node.js and npm versions:

```powershell
node --version
npm --version
```

Then retry:

```powershell
npm install
```

If the project includes a valid `package-lock.json`, you can use:

```powershell
npm ci
```

Use `npm ci` when you want a clean installation based on the lockfile.

### Problem 4: Backend Server Does Not Start

**Possible causes:**

- Missing environment variables.
- Incorrect configuration.
- Port already in use.
- TypeScript compilation errors.
- Missing dependencies.

**Solution:**

1. Check the terminal error.
2. Verify the backend `.env` file if required.
3. Confirm dependencies are installed.
4. Check whether the configured port is already occupied.
5. Run the development command again.

### Problem 5: Port Already in Use

**Example error:**

```text
Error: listen EADDRINUSE
```

**Solution:**

Find the process using the port. Replace `3000` with the actual configured backend port:

```powershell
Get-NetTCPConnection -LocalPort 3000 -State Listen
```

Inspect the process ID:

```powershell
Get-Process -Id <PID>
```

Stop the process only if you have confirmed it is safe to do so:

```powershell
Stop-Process -Id <PID>
```

Alternatively, configure the application to use another available port if supported.

### Problem 6: Frontend Cannot Connect to Backend

**Possible causes:**

- Backend server is not running.
- Incorrect API base URL.
- Incorrect frontend environment variable.
- CORS configuration issue.

**Solution:**

1. Confirm that the backend server is running.
2. Verify the API URL in the frontend environment configuration.
3. Open the browser's Developer Tools.
4. Check the Console and Network tabs.
5. Inspect the failed API request and response.
6. Verify the backend CORS configuration.

### Problem 7: Products Are Not Displayed

**Solution:**

1. Verify that the backend is running.
2. Open the products API endpoint.
3. Check whether the API returns product data.
4. Inspect browser Network requests.
5. Check the frontend console for errors.
6. Verify the product data file and repository configuration if JSON-file storage is used.

### Problem 8: Checkout Is Not Working

**Solution:**

1. Verify that the cart contains valid products.
2. Check the checkout API request.
3. Inspect the API response.
4. Verify product availability and stock.
5. Check backend validation and error messages.
6. Review the backend terminal for errors.

### Problem 9: Changes Are Not Reflected

**Solution:**

1. Save the modified files.
2. Check whether the development server is still running.
3. Refresh the browser.
4. Check the terminal for compilation errors.
5. Restart the development server if necessary.

---
