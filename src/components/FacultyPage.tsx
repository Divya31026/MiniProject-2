import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Faculty } from '../types/database';
import FacultyCard from './FacultyCard';
import { Users } from 'lucide-react';

export default function FacultyPage() {
  const [faculty, setFaculty] = useState<Faculty[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchFaculty() {
      try {
        const { data: deptData, error: deptError } = await supabase
          .from('departments')
          .select('id')
          .eq('code', 'MSCSS')
          .maybeSingle();

        console.log('Department data:', deptData);
        console.log('Department error:', deptError);

        if (deptData) {
          const { data, error } = await supabase
            .from('faculty')
            .select('*')
            .eq('department_id', deptData.id)
            .order('display_order', { ascending: true });
          
          console.log('Faculty data:', data);
          console.log('Faculty error:', error);
          setFaculty(data || []);
        }
      } catch (err) {
        console.error('Error fetching faculty:', err);
      }
      setLoading(false);
    }
    fetchFaculty();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600 rounded-lg blur-lg opacity-50"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-blue-800 p-3 rounded-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
            </div>
            <h2 className="text-4xl font-black text-gray-900 ml-4 bg-gradient-to-r from-blue-700 to-blue-900 bg-clip-text text-transparent">
              FACULTY MEMBERS
            </h2>
            <span className="ml-4 px-4 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
              {faculty.length} Members
            </span>
          </div>
          <div className="w-32 h-1.5 bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-400 rounded-full"></div>
          <p className="text-gray-600 mt-4 text-lg">Meet our experienced and dedicated faculty team</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {faculty.map((member, index) => (
            <div
              key={member.id}
              className="animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <FacultyCard faculty={member} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
