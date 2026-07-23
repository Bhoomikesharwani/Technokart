import React from "react";

const RentalCardSkeleton = () => {
  return (
    <div className="bg-white rounded-3xl border border-orange-50 p-6 animate-pulse">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 h-48 bg-orange-50 rounded-2xl"></div>
        <div className="md:w-2/3 space-y-4">
          <div className="flex justify-between">
            <div className="space-y-2">
              <div className="h-6 w-48 bg-orange-50 rounded-md"></div>
              <div className="h-4 w-24 bg-orange-50 rounded-md"></div>
            </div>
            <div className="h-10 w-32 bg-orange-50 rounded-xl"></div>
          </div>
          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="h-12 bg-orange-50 rounded-xl"></div>
            <div className="h-12 bg-orange-50 rounded-xl"></div>
          </div>
          <div className="h-4 w-full bg-orange-50 rounded-full mt-4"></div>
          <div className="flex gap-4 pt-4">
            <div className="h-12 flex-1 bg-orange-50 rounded-xl"></div>
            <div className="h-12 flex-1 bg-orange-50 rounded-xl"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RentalCardSkeleton;
