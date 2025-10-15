import React from 'react';

export const AccessDeniedComponent = () => {
  // You can replace this with any logic to handle access requests or contact support.
  const handleRequestAccess = () => {
    console.log("Requesting Access...");
  };

  return (
    <div className="w-full h-full min-h-screen bg-gradient-to-br from-purple-50 to-white flex flex-col justify-center items-center p-6">
      <div className="bg-white rounded-2xl shadow-2xl border border-purple-100 p-8 md:p-12 max-w-md w-full text-center">
        {/* Icon Container */}
        <div className="relative mb-6">
          <div className="w-24 h-24 mx-auto bg-gradient-to-br from-[#5928ed] to-[#501dec] rounded-full flex items-center justify-center shadow-lg">
          </div>
        </div>

        {/* Main Message */}
        <h1 className="text-2xl md:text-3xl font-bold text-black mb-3 font-heading">
          Access Denied
        </h1>

        <p className="text-gray-600 mb-6 text-base leading-relaxed">
          You don't have permission to access this page. Please contact your admin or request access.
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            className="w-full bg-[#5928ed] hover:bg-[#3b00ea] text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            onClick={handleRequestAccess}
          >
            Request Access
          </button>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center text-sm text-gray-500">
            Need help? <a href="/contact-support" className="text-[#5928ed] hover:underline">Contact support</a>
          </div>
        </div>
      </div>
    </div>
  );
};

// export default AccessDeniedComponent;
