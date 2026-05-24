import { BookOpen, Globe, Database, Newspaper } from 'lucide-react';

export default function LibraryPage() {
  const resources = [
    {
      icon: BookOpen,
      title: 'Physical Collection',
      items: [
        'Over 50,000 books on computer science and software engineering',
        'Latest editions of reference books and textbooks',
        'Technical journals and magazines',
        'Project reports and dissertations archive'
      ]
    },
    {
      icon: Globe,
      title: 'E-Resources',
      items: [
        'Access to IEEE Xplore Digital Library',
        'ACM Digital Library subscription',
        'SpringerLink online journals',
        'ScienceDirect e-books and journals'
      ]
    },
    {
      icon: Database,
      title: 'Digital Library',
      items: [
        'NPTEL video lectures and course materials',
        'Online coding platforms and tutorials',
        'Research paper databases',
        'Digital repository of student projects'
      ]
    },
    {
      icon: Newspaper,
      title: 'Additional Services',
      items: [
        '24/7 online access to digital resources',
        'Inter-library loan facility',
        'Reference and research assistance',
        'Dedicated reading and study areas'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-12">
        <div className="flex items-center mb-4">
          <BookOpen className="w-8 h-8 text-blue-700 mr-3" />
          <h2 className="text-3xl font-bold text-blue-900">LIBRARY RESOURCES</h2>
        </div>
        <div className="w-20 h-1 bg-yellow-500 mb-6"></div>
        <p className="text-gray-700 leading-relaxed max-w-4xl">
          The department library provides comprehensive resources to support academic and research activities.
          Students have access to an extensive collection of books, journals, e-resources, and digital materials
          covering all aspects of computer science and software engineering.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {resources.map((resource, index) => {
          const Icon = resource.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="bg-blue-100 p-3 rounded-lg mr-4">
                  <Icon className="w-8 h-8 text-blue-700" />
                </div>
                <h3 className="text-xl font-bold text-blue-900">{resource.title}</h3>
              </div>
              <ul className="space-y-3">
                {resource.items.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-700 mr-2 mt-1">•</span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
