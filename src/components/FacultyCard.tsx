import { User, Mail } from 'lucide-react';
import { Faculty } from '../types/database';

interface FacultyCardProps {
  faculty: Faculty;
  index?: number;
}

const colorPalettes = [
  { bg: 'from-blue-600 to-blue-700', circle: 'from-blue-200 to-blue-100' },
  { bg: 'from-purple-600 to-magenta-600', circle: 'from-purple-200 to-pink-100' },
  { bg: 'from-orange-600 to-orange-700', circle: 'from-orange-100 to-amber-100' },
  { bg: 'from-green-600 to-emerald-600', circle: 'from-green-200 to-emerald-100' },
  { bg: 'from-indigo-600 to-blue-700', circle: 'from-indigo-200 to-blue-100' },
];

export default function FacultyCard({ faculty, index = 0 }: FacultyCardProps) {
  const colorPalette = colorPalettes[index % colorPalettes.length];

  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-900 opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>

      <div className={`relative bg-gradient-to-br ${colorPalette.bg} h-48 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500`}>
        {faculty.photo_url ? (
          <div className="flex items-center justify-center w-full h-full">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center overflow-hidden shadow-lg bg-gradient-to-br ${colorPalette.circle} border-4 border-white`}>
              <img
                src={faculty.photo_url}
                alt={faculty.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          </div>
        ) : (
          <div className={`w-32 h-32 rounded-full flex items-center justify-center bg-gradient-to-br ${colorPalette.circle} shadow-lg border-4 border-white`}>
            <User className="w-16 h-16 text-gray-400" strokeWidth={1.5} />
          </div>
        )}
      </div>

      <div className="relative p-5 text-center">
        <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-blue-700 transition-colors duration-300">
          {faculty.name}
        </h3>
        <p className="text-xs font-semibold text-blue-600 bg-blue-50 rounded-full px-3 py-1 inline-block mb-3">
          {faculty.designation}
        </p>

        {faculty.email && (
          <div className="flex items-center justify-center text-xs text-gray-600 hover:text-blue-600 transition-colors duration-300">
            <Mail className="w-3 h-3 mr-1" />
            <p className="truncate">{faculty.email}</p>
          </div>
        )}

        {faculty.specialization && (
          <p className="text-xs text-gray-500 mt-2 italic">
            {faculty.specialization}
          </p>
        )}

        <div className="mt-4 pt-4 border-t border-gray-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-xs text-gray-600 font-medium">
            {faculty.experience_years ? `${faculty.experience_years} years experience` : 'Faculty Member'}
          </p>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <span className="text-white text-lg font-bold">✓</span>
      </div>
    </div>
  );
}
