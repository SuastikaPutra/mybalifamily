import React from "react";
import { Link } from "react-router-dom";

const EmailVerifiedSuccessPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 pt-24">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4 text-accent font-heading">
          Email Verification Successful!
        </h2>
        <p className="text-gray-800 mb-6 font-text">
          Congratulations! Your email has been successfully verified. Your
          account is now active.
        </p>
        <Link
          to="/"
          className="px-6 py-3 rounded-md bg-primary-color text-white font-semibold transition duration-300"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default EmailVerifiedSuccessPage;
