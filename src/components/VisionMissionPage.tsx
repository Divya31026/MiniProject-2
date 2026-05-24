import { Eye, Compass, Target, Award, CheckCircle, Sparkles } from 'lucide-react';

export default function VisionMissionPage() {
  const sections = [
    {
      icon: Eye,
      title: 'Vision',
      color: 'from-blue-600 to-blue-800',
      content:
        'To become a technically competent centre in the domain of Computer Science to meet the changing needs of nation and beyond.'
    },
    {
      icon: Compass,
      title: 'Mission',
      color: 'from-green-600 to-green-800',
      content: [
        'Inculcate conceptual knowledge with profound practical and real time industry exposure to the students.',
        'Nourish a learning ambience to enhance innovations, problem solving skills, leadership qualities, team-spirit and ethical responsibilities.',
        'Vitalize the students to acquire entrepreneurial skills to become global leaders.'
      ]
    }
  ];

  const peo = [
    'Work productively as high competent software professionals with strong domain knowledge to develop smart solutions for the upliftment of society.',
    'Emerge successful entrepreneurs with the strong business managerial skills.',
    'Exhibit eternal improvement to enhance knowledge and skills through life-long learning appreciating human values and ethics.'
  ];

  const po = [
    {
      num: '1',
      title: 'Engineering Knowledge',
      desc:
        'Apply knowledge of mathematics, natural science, computing, engineering fundamentals and an engineering specialization to develop to the solution of complex engineering problems.'
    },
    {
      num: '2',
      title: 'Problem Analysis',
      desc:
        'Identify, formulate, review research literature and analyze complex engineering problems reaching substantiated conclusions with consideration for sustainable development.'
    },
    {
      num: '3',
      title: 'Design/Development of Solutions',
      desc:
        'Design creative solutions for complex engineering problems and design/develop systems/components/processes to meet identified needs with consideration for the public health and safety, whole-life cost, net zero carbon, culture, society and environment as required.'
    },
    {
      num: '4',
      title: 'Conduct Investigations of Complex Problems',
      desc:
        'Conduct investigations of complex engineering problems using research-based knowledge including design of experiments, modelling, analysis and interpretation of data to provide valid conclusions.'
    },
    {
      num: '5',
      title: 'Engineering Tool Usage',
      desc:
        'Create, select and apply appropriate techniques, resources and modern engineering & IT tools, including prediction and modelling recognizing their limitations to solve complex engineering problems.'
    },
    {
      num: '6',
      title: 'The Engineer and The World',
      desc:
        'Analyze and evaluate societal and environmental aspects while solving complex engineering problems for its impact on sustainability with reference to economy, health, safety, legal framework, culture and environment.'
    },
    {
      num: '7',
      title: 'Ethics',
      desc:
        'Apply ethical principles and commit to professional ethics, human values, diversity and inclusion; adhere to national & international laws.'
    },
    {
      num: '8',
      title: 'Individual and Collaborative Team Work',
      desc:
        'Function effectively as an individual, and as a member or leader in diverse/multi-disciplinary teams.'
    },
    {
      num: '9',
      title: 'Communication',
      desc:
        'Communicate effectively and inclusively within the engineering community and society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations considering cultural, language, and learning differences.'
    },
    {
      num: '10',
      title: 'Project Management and Finance',
      desc:
        'Apply knowledge and understanding of engineering management principles and economic decision-making and apply these to one\'s own work, as a member and leader in a team, and to manage projects and in multidisciplinary environments.'
    },
    {
      num: '11',
      title: 'Life-Long Learning',
      desc:
        'Recognize the need for, and have the preparation and ability for i) independent and life-long learning ii) adaptability to new and emerging technologies and iii) critical thinking in the broadest context of technological change.'
    }
  ];

  const pso = [
    'Apply knowledge in diverse areas of computer science and experience an environment conducive in cultivating skills for successful career and entrepreneurship.',
    'Identify the suitable mathematical solution and computing skills required to provide reliable solutions for the real world problems.'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 mb-16">
          {sections.map((section, index) => {
            const Icon = section.icon;
            return (
              <div
                key={index}
                className="relative overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 animate-in fade-in slide-in-from-bottom-4"
              >
                <div className={`bg-gradient-to-r ${section.color} p-1`}>
                  <div className="bg-white p-8 rounded-xl">
                    <div className="flex items-start mb-6">
                      <div className={`bg-gradient-to-br ${section.color} p-4 rounded-xl mr-4 shadow-lg animate-in spin-in`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <h2 className={`text-4xl font-bold bg-gradient-to-r ${section.color} bg-clip-text text-transparent`}>
                        {section.title}
                      </h2>
                    </div>

                    {typeof section.content === 'string' ? (
                      <p className="text-gray-700 text-lg leading-relaxed">{section.content}</p>
                    ) : (
                      <ul className="space-y-3">
                        {section.content.map((item, idx) => (
                          <li key={idx} className="flex items-start hover:translate-x-2 transition-transform duration-300">
                            <CheckCircle className="w-5 h-5 mr-3 mt-1 text-green-600 flex-shrink-0" />
                            <span className="text-gray-700 text-lg">{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mb-16">
          <div className="flex items-center mb-8 animate-in fade-in slide-in-from-left-4">
            <Target className="w-10 h-10 text-purple-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-900">Program Educational Objectives (PEO)</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {peo.map((objective, index) => (
              <div
                key={index}
                className="relative group animate-in fade-in slide-in-from-bottom-4"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 blur"></div>
                <div className="relative bg-white p-6 rounded-xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600">
                        <Sparkles className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <p className="text-gray-800 leading-relaxed">{objective}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="flex items-center mb-8 animate-in fade-in slide-in-from-left-4">
            <Award className="w-10 h-10 text-blue-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-900">Program Outcomes (PO)</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {po.map((outcome, index) => (
              <div
                key={index}
                className="group cursor-pointer animate-in fade-in zoom-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="h-full bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border-b-4 border-transparent hover:border-blue-600">
                  <div className="flex items-center mb-4">
                    <span className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold text-sm">
                      {outcome.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{outcome.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{outcome.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center mb-8 animate-in fade-in slide-in-from-left-4">
            <Compass className="w-10 h-10 text-orange-600 mr-3" />
            <h2 className="text-4xl font-bold text-gray-900">Program Specific Outcomes (PSO)</h2>
          </div>
          <div className="space-y-4">
            {pso.map((outcome, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 animate-in fade-in slide-in-from-right-4"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-red-400 to-pink-400 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                <div className="relative bg-white p-6 group-hover:bg-opacity-10 transition duration-300">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-4">
                      <div className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white font-bold text-sm">
                        {index + 1}
                      </div>
                    </div>
                    <p className="text-gray-800 text-lg leading-relaxed pt-0.5">{outcome}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
