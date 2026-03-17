# Windows Setup Guide

This page will help you set up everything you need on a Windows laptop to start practicing API testing. Follow each step in order.

## Step 1: Install Node.js

Node.js is needed to run the mock API server.

1. Go to [https://nodejs.org](https://nodejs.org)
2. Click the **LTS** (Long Term Support) button — this downloads the installer
3. Run the downloaded `.msi` file
4. Click **Next** through all the steps (keep all defaults)
5. Make sure **"Add to PATH"** is checked (it is by default)
6. Click **Install**, then **Finish**

### Verify Installation

Open **Command Prompt** (press `Win + R`, type `cmd`, press Enter):

```
node --version
npm --version
```

You should see version numbers like `v20.x.x` and `10.x.x`. If you see these, Node.js is installed correctly.

## Step 2: Install Git Bash

Git Bash gives you a terminal that works like Mac/Linux, so all the commands in this guide will work.

1. Go to [https://git-scm.com/downloads/win](https://git-scm.com/downloads/win)
2. Click **"Click here to download"** the latest version
3. Run the downloaded installer
4. Click **Next** through all steps — **keep all the defaults**
5. On the "Adjusting your PATH" screen, select **"Git from the command line and also from 3rd-party software"** (this is the default)
6. Click **Install**, then **Finish**

### How to Open Git Bash

- Right-click on your Desktop or any folder → **"Open Git Bash here"**
- Or search for "Git Bash" in the Start menu

!!! tip "Use Git Bash for Everything"
    For the rest of this guide, always use **Git Bash** instead of Command Prompt or PowerShell. The commands (like `curl`) work out of the box in Git Bash.

## Step 3: Install VS Code (Recommended)

VS Code is a free code editor that makes API testing easier.

1. Go to [https://code.visualstudio.com](https://code.visualstudio.com)
2. Click **"Download for Windows"**
3. Run the installer, keep defaults
4. Check **"Add to PATH"** and **"Add Open with Code to context menu"** options

### Install the REST Client Extension

1. Open VS Code
2. Press `Ctrl + Shift + X` to open Extensions
3. Search for **"REST Client"** by Huachao Mao
4. Click **Install**

## Step 4: Download and Run the Mock API Server

### Option A: Using Git (Recommended)

Open **Git Bash** and run:

```bash
cd ~/Desktop
git clone https://github.com/sharathvutpala/api-testing-mock.git
cd api-testing-mock/mock-api
npm install
npm start
```

### Option B: Without Git

1. Go to [https://github.com/sharathvutpala/api-testing-mock](https://github.com/sharathvutpala/api-testing-mock)
2. Click the green **"Code"** button → **"Download ZIP"**
3. Extract the ZIP to your Desktop
4. Open **Git Bash**
5. Run:

```bash
cd ~/Desktop/api-testing-mock-main/mock-api
npm install
npm start
```

### You Should See

```
🚀 API Testing Practice Server running at http://localhost:3000

Available endpoints:
  Users:    http://localhost:3000/api/users
  Products: http://localhost:3000/api/products
  Orders:   http://localhost:3000/api/orders
  Reset:    POST http://localhost:3000/api/reset

Happy testing! 🧪
```

!!! warning "Keep This Window Open"
    The server runs as long as this Git Bash window is open. Don't close it while practicing. Open a **second** Git Bash window for running commands.

## Step 5: Verify Everything Works

Open a **new** Git Bash window (keep the server running in the first one) and run:

```bash
curl http://localhost:3000/api/users
```

You should see JSON data with 3 users. If you do — you're all set! 🎉

You can also open your browser and go to [http://localhost:3000/api/users](http://localhost:3000/api/users) to see the same data.

## Step 6: Install Postman

Postman is the main tool you'll use for API testing.

1. Go to [https://www.postman.com/downloads/](https://www.postman.com/downloads/)
2. Click **"Download"** for Windows
3. Run the installer
4. Create a free account (or sign in with Google)

### Your First Test in Postman

1. Open Postman
2. Click the **`+`** tab to create a new request
3. Make sure **GET** is selected in the dropdown
4. Type `http://localhost:3000/api/users` in the URL field
5. Click **Send**
6. You should see the users list in the response panel below

If you see the data — congratulations, you just made your first API call! 🎉

## Quick Reference: Common Git Bash Commands

| Command | What It Does |
|---|---|
| `cd ~/Desktop` | Go to your Desktop folder |
| `cd folder-name` | Go into a folder |
| `cd ..` | Go back one folder |
| `ls` | List files in current folder |
| `pwd` | Show which folder you're in |
| `Ctrl + C` | Stop a running server |
| `clear` | Clear the screen |

## Troubleshooting

### "node is not recognized"
Node.js wasn't added to PATH. Uninstall and reinstall Node.js, making sure "Add to PATH" is checked. Then **restart** Git Bash.

### "npm install" shows errors
Make sure you're inside the `mock-api` folder. Run `pwd` to check — it should end with `/mock-api`.

### "curl is not recognized"
You're probably using Command Prompt instead of Git Bash. Always use **Git Bash**.

### Server won't start / port already in use
Another process is using port 3000. Close all Git Bash windows, reopen one, and try again. Or restart your computer.

### Can't connect to localhost:3000
Make sure the server is running in another Git Bash window. You should see the "Happy testing!" message.

---

**You're all set! Now head to the [Hands-On Practice](../hands-on/setup-mock-api.md) section and start testing.**
