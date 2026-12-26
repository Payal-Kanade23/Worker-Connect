import { LockKeyhole , ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
function LoginFirst() {
  return (
   <div className="min-h-screen flex items-center justify-center bg-[#f8fafc] px-4">
  <div className="w-full max-w-md rounded-2xl border border-gray-100 bg-white p-8 text-center shadow-lg shadow-gray-200/50">

    {/* Icon */}
    <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-teal-50">
      <LockKeyhole className="h-8 w-8 text-teal-600" />
    </div>

    {/* Content */}
    <h1 className="mb-3 text-2xl font-bold text-gray-900">
      Login Required
    </h1>

    <p className="mb-7 text-sm leading-6 text-gray-500">
      You need to be logged in to access this page.
      Please sign in to continue.
    </p>

    {/* Button */}
    <Link
      to="/login"
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 font-semibold text-white shadow-md shadow-teal-600/20 transition-all duration-200 hover:bg-teal-700 hover:shadow-lg"
    >
      Login to Continue
      <ArrowRight size={18} />
    </Link>

    <p className="mt-5 text-xs text-gray-400">
      Don't have an account? Sign up to get started.
    </p>
  </div>
</div>
  );
}

export default LoginFirst;
