"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { createClient } from "@/lib/supabase/client";

interface FileUploadBoxProps {
  title: string;
  file: File | null;
  setFile: (file: File | null) => void;
}

function FileUploadBox({ title, file, setFile }: FileUploadBoxProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0] || null;
    console.log("Selected file:", selectedFile);
    setFile(selectedFile);
  };

  const handleCancel = () => {
    console.log("File selection canceled.");
    setFile(null);
  };

  return (
    <div className="w-full max-w-md rounded-xl border border-gray-300 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-xl font-semibold text-gray-800">
        {title}
      </h2>

      {/* File input */}
      <input
        id={title}
        type="file"
        onChange={handleFileChange}
        className="hidden"
      />

      {!file ? (
        <label
          htmlFor={title}
          className="flex cursor-pointer items-center justify-center rounded-lg border-2 border-dashed border-gray-300 px-4 py-8 text-gray-500 transition hover:border-blue-500 hover:text-blue-500"
        >
          <span>Click to choose a file</span>
        </label>
      ) : (
        <div className="rounded-lg bg-gray-50 p-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm text-gray-500">Selected file</p>

              <p className="truncate font-medium text-gray-800">
                {file.name}
              </p>

              <p className="text-xs text-gray-500">
                {(file.size / 1024).toFixed(2)} KB
              </p>
            </div>

            <button
              type="button"
              onClick={handleCancel}
              className="rounded-md border border-red-300 px-3 py-1.5 text-sm text-red-600 transition hover:bg-red-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

async function handleProcess(
  fileA: File | null,
  fileB: File | null,
  setResponseText: React.Dispatch<React.SetStateAction<string>>,
  setIsProcessing: React.Dispatch<React.SetStateAction<boolean>>,
  setProcessingError: React.Dispatch<React.SetStateAction<string>>,
): Promise<void> {
  if (!fileA || !fileB) {
    alert("Please select both files.");
    return;
  }

  setIsProcessing(true);
  setProcessingError("");

  try {
    const formData = new FormData();

    formData.append("file_a", fileA);
    formData.append("file_b", fileB);

    const supabase = createClient();
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      throw error;
    }

    const access_token = session?.access_token;
    if (!access_token) {
      setProcessingError("Please log in before processing files.");
      return;
    }

    const response = await fetch("http://localhost:8000/process", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const result = await response.json();
    setResponseText(result.response);
  } catch (error) {
    console.error("File processing error:", error);
    setProcessingError("Unable to process files. Please try again.");
  } finally {
    setIsProcessing(false);
  }
};

export default function Home() {
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);
  const [responseText, setResponseText] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingError, setProcessingError] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const supabase = createClient();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(Boolean(session));
    });

    return () => subscription.unsubscribe();
  }, []);

  async function handleSignOut() {
    setIsSigningOut(true);
    setAuthError("");

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();

      if (error) {
        throw error;
      }

      setIsAuthenticated(false);
    } catch (error) {
      console.error("Logout error:", error);
      setAuthError("Unable to log out. Please try again.");
    } finally {
      setIsSigningOut(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Resume Optimizer</h1>
        <div className="flex items-center gap-3">
          <Link
            href="/about"
            className="rounded-lg px-4 py-2 text-gray-700 transition hover:bg-gray-200"
          >
            About
          </Link>
          {isAuthenticated === true && (
            <button
              type="button"
              onClick={handleSignOut}
              disabled={isSigningOut}
              className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSigningOut ? "Logging out..." : "Log Out"}
            </button>
          )}
          {isAuthenticated === false && (
            <>
              <Link
                href="/login"
                className="rounded-lg border border-blue-600 px-4 py-2 text-blue-600 transition hover:bg-blue-50"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>
      {authError && (
        <p role="alert" className="mb-4 text-right text-sm text-red-600">
          {authError}
        </p>
      )}
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Upload Resume and Job Description
        </h1>

        <p className="mb-8 text-gray-600">
          Upload the resume and Job Description separately.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <FileUploadBox
            title="Resume"
            file={fileA}
            setFile={setFileA}
          />

          <FileUploadBox
            title="Job Description"
            file={fileB}
            setFile={setFileB}
          />
        </div>

        {responseText == "" ? (
          <>
            <button
              onClick={() =>
                handleProcess(
                  fileA,
                  fileB,
                  setResponseText,
                  setIsProcessing,
                  setProcessingError,
                )
              }
              disabled={isProcessing}
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isProcessing ? "Processing..." : "Process Files"}
            </button>
            {isProcessing && (
              <p role="status" className="mt-3 text-gray-600">
                Your files are being processed. This may take a moment.
              </p>
            )}
            {processingError && (
              <p role="alert" className="mt-3 text-red-600">
                {processingError}
              </p>
            )}
          </>
        ) : (
          <div className="mt-6 rounded-lg bg-gray-50 p-4">
            <div className="text-gray-900 prose prose-slate max-w-none">
              <ReactMarkdown>
                {responseText}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
      <footer className="mt-12 text-center text-sm text-gray-500">
        &copy; 2026 Resume Optimizer. All rights reserved.
      </footer>
    </main>
  );
}