
import React from 'react';
import { LOGO_URL } from '../constants';

const Header: React.FC = () => {
  return (
    <header className="h-14 border-b border-gray-100 px-6 flex items-center justify-between bg-white z-50">
      {/* Left side: Logo and Navigation */}
      <div className="flex items-center">
        <div className="flex items-center gap-2 mr-6">
          <img src={LOGO_URL} alt="Logo" className="h-8 w-auto" />
        </div>
        
        <nav className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-[15px] font-medium text-gray-800 hover:text-[#3B5BFF] transition-colors">
            AI工具箱
            <i className="fa-solid fa-chevron-down text-[10px] text-gray-400"></i>
          </button>
          
          <div className="w-[1px] h-4 bg-gray-200 mx-1"></div>
          
          <span className="text-[15px] font-medium text-gray-800">
            AI智能成片
          </span>
        </nav>
      </div>

      {/* Right side: User Profile and Notifications */}
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 transition-colors">
          <i className="fa-regular fa-bell text-[18px]"></i>
          <span className="text-[14px]">消息</span>
        </button>
        
        <div className="flex items-center gap-2 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-gray-100 overflow-hidden ring-1 ring-gray-100 group-hover:ring-[#3B5BFF] transition-all">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-[14px] text-gray-800 font-medium">王大锤</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
