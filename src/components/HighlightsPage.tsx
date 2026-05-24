import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Department } from '../types/database';
import { Sparkles } from 'lucide-react';

export default function HighlightsPage() {
  const [department, setDepartment] = useState<Department | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data } = await supabase
        .from('departments')
        .select('*')
        .eq('code', 'MSCSS')
        .maybeSingle();
      setDepartment(data);
      setLoading(false);
    }
    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-700"></div>
      </div>
    );
  }

  const highlights = [
    'Industry-aligned curriculum with emphasis on emerging technologies',
    'Hands-on training through live projects and internships',
    'State-of-the-art laboratories and computing infrastructure',
    'Expert faculty with industry and research experience',
    'Strong placement record with leading IT companies',
    'Research opportunities in AI, ML, Cloud Computing, and Cybersecurity',
    'Regular workshops, seminars, and guest lectures by industry experts',
    'Student-driven coding clubs and technical communities'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <Sparkles className="w-8 h-8 text-blue-700 mr-3" />
          <h2 className="text-3xl font-bold text-blue-900">DEPARTMENT HIGHLIGHTS</h2>
        </div>
        <div className="w-20 h-1 bg-yellow-500"></div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {highlights.map((highlight, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow border-l-4 border-blue-700"
          >
            <div className="flex items-start">
              <span className="flex-shrink-0 w-8 h-8 bg-blue-700 text-white rounded-full flex items-center justify-center font-bold text-sm mr-4">
                {index + 1}
              </span>
              <p className="text-gray-700 leading-relaxed">{highlight}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
