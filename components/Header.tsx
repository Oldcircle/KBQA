import React from 'react';
import { BookOpen } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 w-full z-50 px-6 py-4 pointer-events-none">
      <div className="flex items-center gap-2">
        <BookOpen className="h-6 w-6 text-blue-600" />
        <span className="font-bold text-xl tracking-tight text-gray-900/50">KBQA<span className="text-blue-600/50">Evolution</span></span>
      </div>
    </header>
  );
};

export default Header;