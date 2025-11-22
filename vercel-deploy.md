# Deploying Shiny Earendel to Vercel

Vercel is the creators of Next.js and provides the easiest way to deploy your application.

## Option 1: Using Vercel CLI (Recommended)

1.  **Install Vercel CLI**:
    
    **Option A: Global Install (requires admin permissions)**
    If you see an `EACCES` error, use `sudo`:
    ```bash
    sudo npm i -g vercel
    ```

    **Option B: Use npx (no installation needed)**
    You can run Vercel commands directly without installing:
    ```bash
    npx vercel login
    npx vercel
    ```

2.  **Login to Vercel**:
    ```bash
    vercel login
    # OR if you didn't install globally:
    npx vercel login
    ```

3.  **Deploy**:
    Run the following command in your project root:
    ```bash
    vercel
    ```

4.  **Follow the Prompts**:
    -   **Set up and deploy?**: `Y`
    -   **Which scope?**: Select your account.
    -   **Link to existing project?**: `N`
    -   **Project name**: `shiny-earendel` (or your preferred name)
    -   **In which directory?**: `./` (default)
    -   **Want to modify these settings?**: `N` (default settings work for Next.js)

5.  **Production Deployment**:
    Once you are happy with the preview, deploy to production:
    ```bash
    vercel --prod
    ```

## Option 2: Using Vercel Dashboard (Git Integration)

1.  **Push your code to GitHub/GitLab/Bitbucket**.
2.  Go to [Vercel Dashboard](https://vercel.com/new).
3.  **Import Project**: Select your repository.
4.  **Configure Project**:
    -   **Framework Preset**: Next.js (should be auto-detected).
    -   **Root Directory**: `./`
    -   **Build Command**: `npm run build` (default)
    -   **Output Directory**: `.next` (default)
    -   **Install Command**: `npm install` (default)
5.  **Deploy**: Click **Deploy**.

## Important Note on Data Persistence

Since this application currently uses **in-memory storage** (a simple array in `lib/data.ts`), **all user-uploaded photos and edits will be lost** whenever the Vercel server restarts or redeploys (which happens frequently in serverless environments).

**To make this a real, persistent blog, you must:**
1.  **Connect a Database**: Use Vercel Postgres, MongoDB, or Supabase to store post metadata.
2.  **Connect Object Storage**: Use Vercel Blob, AWS S3, or Cloudinary to store the actual image files (instead of Base64 strings).
