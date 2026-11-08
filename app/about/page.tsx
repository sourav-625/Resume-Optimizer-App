// This page lists the about information of the application. It provides details about the purpose of the application, its features, and how it can be used effectively. The page is designed to give users a clear understanding of what the application does and how it can benefit them.

import React from "react";

const AboutPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <div className="mb-8 flex items-center justify-between">
                <a
                    href="/"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
                >
                    &lt; Home
                </a>
            </div>
            <div className="mx-auto max-w-5xl">
                <h1 className="mb-4 text-3xl font-bold text-gray-900">About Resume Optimizer</h1>
                <p className="mb-4 text-gray-700">
                    Resume Optimizer is a web application designed to help job seekers enhance their resumes by comparing them against job descriptions. The application analyzes the content of both the resume and the job description, providing feedback on how well the resume matches the requirements of the job.
                </p>
                <p className="mb-4 text-gray-700">
                    Key features of Resume Optimizer include:
                </p>
                <ul className="list-disc pl-5 text-gray-700">
                    <li className="mb-2">File Upload: Users can upload their resume and the job description they are interested in.</li>
                    <li className="mb-2">Content Analysis: The application analyzes the text of both documents to identify key skills, qualifications, and experiences.</li>
                    <li className="mb-2">Feedback Generation: Based on the analysis, the application provides feedback on how well the resume aligns with the job description, highlighting areas for improvement.</li>
                    <li className="mb-2">User-Friendly Interface: The application features a simple and intuitive interface, making it easy for users to navigate and utilize its features effectively.</li>
                </ul>
                <p className="mb-4 text-gray-700">
                    By using Resume Optimizer, job seekers can gain valuable insights into how to improve their resumes, increasing their chances of landing interviews and securing job offers.
                </p>
            </div>
        </div>
    );
};

export default AboutPage;