"use client";
import React from "react";
import { Building2, Award, MapPin, Globe, TrendingUp } from "lucide-react";
import { UniversityCardProps } from "@/lib/types/types";
import Image from "next/image";

const UniversityCard: React.FC<UniversityCardProps> = ({
  institutionName,
  subjectName,
  subjectRank,
  country,
  globalRank,
  imageUrl,
}) => {
  return (
    <div
      className="h-full flex flex-col bg-white border border-gray-200 rounded-lg hover:shadow-lg 
                    transition-all duration-200 overflow-hidden group cursor-pointer"
    >
      {/* Header Section */}
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-start gap-4">
          {/* University Logo/Icon */}
          <div className="shrink-0">
            {imageUrl ? (
              <Image
                src={imageUrl}
                alt={institutionName}
                className="w-14 h-14 rounded-lg object-cover border border-gray-200"
              />
            ) : (
              <div
                className="w-14 h-14 rounded-lg bg-blue-50 flex items-center 
                            justify-center border border-blue-100"
              >
                <Building2 className="h-7 w-7 text-blue-600" />
              </div>
            )}
          </div>

          {/* Institution Info */}
          <div className="flex-1 min-w-0">
            <h3
              className="text-lg font-semibold text-gray-900 mb-1 
                         group-hover:text-blue-600 transition-colors line-clamp-2"
            >
              {institutionName}
            </h3>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
              <span>{country}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-5">
        {/* Subject Info */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-700">
              Subject Area
            </span>
          </div>
          <p className="text-base font-semibold text-gray-900 ml-6">
            {subjectName}
          </p>
        </div>

        {/* Rankings Section */}
        <div className="grid grid-cols-2 gap-4">
          {/* Subject Rank */}
          <div
            className="bg-linear-to-br from-blue-50 to-indigo-50 rounded-lg p-3 
                        border border-blue-100"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <TrendingUp className="h-3.5 w-3.5 text-blue-600" />
              <span className="text-xs font-medium text-blue-900">
                Subject Rank
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-blue-700">
                #{subjectRank}
              </span>
              <span className="text-xs text-blue-600">2025</span>
            </div>
          </div>

          {/* Global Rank */}
          <div
            className="bg-linear-to-br from-purple-50 to-pink-50 rounded-lg p-3 
                        border border-purple-100"
          >
            <div className="flex items-center gap-1.5 mb-1">
              <Globe className="h-3.5 w-3.5 text-purple-600" />
              <span className="text-xs font-medium text-purple-900">
                Global Rank
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-purple-700">
                #{globalRank}
              </span>
              <span className="text-xs text-purple-600">2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer/Action Section */}
      <div className="px-5 pb-5">
        <button
          className="w-full py-2.5 bg-blue-600 text-white font-medium rounded-lg 
                         hover:bg-blue-700 transition-colors text-sm"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default UniversityCard;
