import { Link } from "react-router-dom";

const Landing = () => (
  <div className="mx-auto max-w-5xl px-6 py-24 text-center">
    <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white md:text-6xl">
      The all-in-one <span className="text-primary-600">College ERP</span> & Career Platform
    </h1>
    <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-500">
      Notes sharing, placements, events, announcements, and AI-powered career tools — built for modern campuses.
    </p>
    <div className="mt-10 flex justify-center gap-4">
      <Link to="/register" className="rounded-lg bg-primary-600 px-6 py-3 font-medium text-white hover:bg-primary-700">
        Get Started
      </Link>
      <Link to="/login" className="rounded-lg border border-gray-300 px-6 py-3 font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300">
        Sign In
      </Link>
    </div>
  </div>
);

export default Landing;
