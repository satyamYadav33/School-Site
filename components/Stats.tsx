import React from 'react';
import { Users, BookOpen, Trophy, UserCheck } from 'lucide-react';
import { Stat } from '../types';

const stats: Stat[] = [
  { label: 'Students', value: '3000+', icon: <Users size={40} /> },
  { label: 'Teachers', value: '100+', icon: <UserCheck size={40} /> },
  { label: 'Years of Excellence', value: '18+', icon: <Trophy size={40} /> },
  { label: 'Practical Labs', value: '25+', icon: <BookOpen size={40} /> },
];

const Stats: React.FC = () => {
  return (
    <div className="bg-sgn-light relative -mt-20 z-20 mx-4 md:mx-auto max-w-7xl rounded-xl shadow-2xl p-8 lg:p-12">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center text-center space-y-3 group">
            <div className="p-4 bg-white rounded-full shadow-md text-sgn-primary group-hover:bg-sgn-primary group-hover:text-sgn-secondary transition-colors duration-300">
              {stat.icon}
            </div>
            <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
            <p className="text-gray-600 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
