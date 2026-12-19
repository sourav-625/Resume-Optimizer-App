# Resume Optimizer

Resume Optimizer is a web application for tailoring a resume to a specific job description. It pairs a Next.js interface with a separately deployed FastAPI service, which uses a retrieval-augmented generation (RAG) agent to analyze the submitted documents and return suggested resume modifications.

## What it does

- Accepts a resume and a job description as separate file uploads.
- Sends both files to the FastAPI processing service for analysis.
- Displays the service's response as formatted Markdown.
- Provides account sign-up, login, and logout through Supabase authentication.
- Includes an About page describing the application.

The generated suggestions are intended to help users adapt their resumes to a role. Review the output and make sure any changes accurately represent your experience.

## How it works

1. Select a resume file and a job description file on the home page.
2. Choose **Process Files** to submit both files.
3. The browser sends a `multipart/form-data` request to the FastAPI service's `/process` endpoint. The uploaded files use the form fields `file_a` (resume) and `file_b` (job description).
4. The application renders the `response` value from the service's JSON response as Markdown.

The current frontend points to `http://localhost:8000/process`. For a deployed setup, update the endpoint in `app/page.tsx` to the URL of your FastAPI deployment and configure the service to accept requests from the frontend's origin.

## Technology

- [Next.js](https://nextjs.org/) 16 with the App Router
- [React](https://react.dev/) 19 and [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [Supabase](https://supabase.com/) Auth using `@supabase/ssr`
- [React Markdown](https://github.com/remarkjs/react-markdown) for rendering analysis results
- A separately deployed FastAPI service for RAG-based document analysis

## Getting started

### Prerequisites

- Node.js compatible with Next.js 16
- npm (or another compatible package manager)
- A running FastAPI processing service
- A Supabase project if you want to use sign-up and login

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env.local` file in the project root:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

These public Supabase values are used by the browser and server Supabase clients. Configure authentication providers and any email-confirmation settings in your Supabase project as appropriate. Do not put secret or service-role keys in `NEXT_PUBLIC_*` variables or commit credentials to source control.

### Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The FastAPI service must also be reachable at `http://localhost:8000` for document processing to work with the current frontend configuration.

## FastAPI integration contract

The frontend currently expects the processing service to:

- Accept `POST /process` requests with `multipart/form-data`.
- Read the `file_a` and `file_b` file fields.
- Return a JSON response containing a string in the `response` field, for example:

```json
{
  "response": "## Suggested updates\n..."
}
```

For local development, the API must allow cross-origin requests from the Next.js development origin (`http://localhost:3000`). In production, configure CORS for the actual frontend domain and point the frontend at the deployed API. The frontend currently calls the API directly from the browser; it does not route processing requests through the Next.js upload handler.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server (after building) |
| `npm run lint` | Run ESLint |

## Application routes

| Route | Purpose |
| --- | --- |
| `/` | Upload a resume and job description, then view processing results |
| `/about` | Overview of the application |
| `/signup` | Create an account with Supabase Auth |
| `/login` | Sign in with an existing Supabase account |

Authentication is available through the interface, but the current resume-processing flow does not require a signed-in session.

## Project structure

```text
app/
  about/page.tsx       About page
  api/upload/route.ts  Upload API example route
  login/page.tsx       Sign-in page
  signup/page.tsx      Account creation page
  page.tsx             Main upload and results interface
lib/
  supabase/            Supabase browser, server, and session helpers
proxy.ts               Supabase session refresh proxy
```

The `/api/upload` route is separate from the current processing flow. The home page posts directly to the FastAPI service.

## Deployment notes

1. Set the Supabase environment variables in the hosting provider.
2. Configure the FastAPI endpoint in the frontend for the target environment; the current URL is local to development.
3. Set the FastAPI service's CORS policy to allow the deployed frontend origin.
4. Deploy the Next.js app using the hosting platform's supported Next.js workflow.
5. Test sign-up, login, file submission, and result rendering in the deployed environment.

The browser sends the selected files directly to the FastAPI service. Ensure that service uses appropriate transport security, validates uploads, and handles resume and job-description data according to your privacy and retention requirements.
