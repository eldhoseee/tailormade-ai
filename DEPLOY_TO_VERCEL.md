---
description: How to deploy the application to Vercel
---

# Deploying to Vercel

This workflow guides you through deploying your Vite/React application to Vercel.

## Prerequisites
- You have a Vercel account (https://vercel.com/signup).
- You have the Vercel CLI installed, OR you prefer using the Vercel Dashboard.

## Option A: Using Vercel CLI (Recommended for Speed)

1.  **Install Vercel CLI** (if not already installed):
    ```powershell
    npm install -g vercel
    ```

2.  **Login to Vercel**:
    ```powershell
    vercel login
    ```
    (Follow the instructions in the browser to authorize)

3.  **Deploy**:
    Run the following command in your project root:
    ```powershell
    vercel
    ```
    - Set up and deploy? **Y**
    - Which scope? (Select your team/account)
    - Link to existing project? **N**
    - Project name? (Press Enter for default or type `tailormade-ai`)
    - In which directory is your code located? **./** (Press Enter)
    - Want to modify these settings? **N** (Vercel automatically detects Vite)

4.  **Production Deployment**:
    Once you are happy with the preview, deploy to production:
    ```powershell
    vercel --prod
    ```

## Option B: Using Vercel Dashboard (Git Integration)

1.  **Push your code** to a GitHub/GitLab/Bitbucket repository.
2.  Go to the [Vercel Dashboard](https://vercel.com/dashboard).
3.  Click **"Add New..."** -> **"Project"**.
4.  **Import** your git repository.
5.  Vercel will detect "Vite".
6.  Click **Deploy**.

## Configuration Note
A `vercel.json` file has been added to your project to ensure routing works correctly (rewriting all paths to `index.html`). This prevents 404 errors when refreshing pages like `/results`.
