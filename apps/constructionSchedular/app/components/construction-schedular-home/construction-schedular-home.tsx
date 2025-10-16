import React from 'react';

const ConstructionSchedularHome: React.FC = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Construction Schedular
      </h1>
      <p className="text-gray-600 mb-6">
        Welcome to the Construction Schedular application. Manage your construction projects and schedules efficiently.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Project Scheduling
          </h2>
          <p className="text-gray-600">
            Create and manage construction project schedules with timeline management.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Resource Management
          </h2>
          <p className="text-gray-600">
            Allocate and track resources across multiple construction projects.
          </p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Progress Tracking
          </h2>
          <p className="text-gray-600">
            Monitor project progress and milestone achievements in real-time.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ConstructionSchedularHome;