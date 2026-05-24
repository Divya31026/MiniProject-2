import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Department } from '../types/database';
import { Laptop } from 'lucide-react';

export default function LaboratoriesPage() {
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

  if (!department) {
    return <div className="p-8 text-center">Department not found</div>;
  }

  const labs = [
    {
      name: 'Software Development Lab',
      description: 'Equipped with modern IDEs, version control systems, and collaborative development tools for full-stack software development.'
    },
    {
      name: 'Database Management Lab',
      description: 'Features enterprise-grade database systems including MySQL, PostgreSQL, MongoDB, and Oracle for hands-on database design and management.'
    },
    {
      name: 'Cloud Computing Lab',
      description: 'Access to AWS, Azure, and Google Cloud platforms for practical training in cloud architecture, deployment, and management.'
    },
    {
      name: 'Cybersecurity Lab',
      description: 'Specialized infrastructure for learning network security, ethical hacking, cryptography, and security auditing techniques.'
    },
    {
      name: 'AI & Machine Learning Lab',
      description: 'High-performance computing systems with GPU support for training and deploying AI/ML models using TensorFlow, PyTorch, and scikit-learn.'
    },
    {
      name: 'Research & Innovation Center',
      description: 'Dedicated space for student research projects, innovation activities, and collaborative work on cutting-edge technologies.'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <Laptop className="w-8 h-8 text-blue-700 mr-3" />
          <h2 className="text-3xl font-bold text-blue-900">LABORATORIES & FACILITIES</h2>
        </div>
        <div className="w-20 h-1 bg-yellow-500 mb-6"></div>
        <p className="text-gray-700 leading-relaxed max-w-4xl">
          {department.facilities}
        </p>

        <div className="mt-6 rounded-lg overflow-hidden shadow-lg max-w-4xl">
          <img
            src="/lab.jpg"
            alt="Laboratory Facilities"
            className="w-full h-auto object-cover"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mt-8">
        {labs.map((lab, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow"
          >
            <h3 className="text-xl font-bold text-blue-900 mb-3">{lab.name}</h3>
            <p className="text-gray-700 leading-relaxed">{lab.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
