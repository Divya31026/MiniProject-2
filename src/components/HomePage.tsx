import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Department, DepartmentDetails } from '../types/database';

export default function HomePage() {
  const [department, setDepartment] = useState<Department | null>(null);
  const [details, setDetails] = useState<DepartmentDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const aboutDepartmentText =
    "M.Sc. Software Systems under the Computer Technology Postgraduate (CTPG) program is a unique integrated five-year course designed to provide students with a strong foundation in both theoretical and practical aspects of software development and system design. This program blends core concepts of computer science with advanced topics in software engineering, aiming to develop professionals who can innovate and lead in the fast-paced tech industry. Students are trained in programming, database management, system architecture, cloud computing, cybersecurity, and emerging technologies like AI and machine learning. With a curriculum that evolves with industry trends, the course emphasizes hands-on experience through projects, internships, and research activities. By the end of the five years, graduates are equipped with a master's level understanding and industry-ready skills, making them highly competent for roles in software development, IT consulting, system analysis, and tech-driven entrepreneurship.";

  useEffect(() => {
    async function fetchData() {
      const { data: deptData } = await supabase
        .from('departments')
        .select('*')
        .eq('code', 'MSCSS')
        .maybeSingle();

      if (deptData) {
        setDepartment(deptData);
        const { data: detailsData } = await supabase
          .from('department_details')
          .select('*')
          .eq('department_id', deptData.id)
          .maybeSingle();
        setDetails(detailsData);
      }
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

  if (!department) {
    return <div className="p-8 text-center">Department not found</div>;
  }

  return (
    <div className="space-y-8">
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                ABOUT THE DEPARTMENT
              </h2>
              <div className="w-20 h-1 bg-yellow-500 mb-6"></div>
            </div>
            <img
              src="/logo.jpg"
              alt="Kongu Engineering College Logo"
              className="h-20 w-auto rounded-md shadow-sm bg-white p-1 self-start sm:self-auto"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="text-gray-700 leading-relaxed text-justify space-y-4">
              <p>{aboutDepartmentText}</p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src="/building.jpg"
                alt="Department Building"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {details && (
        <section className="bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">
                Department Details
              </h3>
              <div className="w-16 h-1 bg-blue-700"></div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-blue-700">
                <p className="text-xs text-gray-500 uppercase mb-2 tracking-wide">
                  HEAD OF DEPARTMENT
                </p>
                <p className="text-xl font-bold text-blue-900">
                  {details.head_of_department}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  {details.hod_designation}
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-blue-700">
                <p className="text-xs text-gray-500 uppercase mb-2 tracking-wide">
                  TOTAL INTAKE
                </p>
                <p className="text-4xl font-bold text-blue-900">
                  {details.total_intake}
                </p>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-blue-700">
                <p className="text-xs text-gray-500 uppercase mb-2 tracking-wide">
                  PH.D
                </p>
                <p className="text-4xl font-bold text-blue-900">
                  {details.phd_scholars}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
