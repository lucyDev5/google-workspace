import React from 'react';
import { 
  BarChart3, 
  Users, 
  FileText, 
  Calculator, 
  Settings,
  FolderOpen,
  Mail,
  HelpCircle,
  Zap,
  Star
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, color: 'blue' },
    { id: 'suppliers', label: 'Suppliers', icon: Users, color: 'purple' },
    { id: 'products', label: 'Master Sheet', icon: FileText, color: 'green' },
    { id: 'quotes', label: 'Quote Sheet', icon: Calculator, color: 'pink' },
    { id: 'config', label: 'Configuration', icon: Settings, color: 'gray' },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 h-screen flex flex-col">
      {/* Enhanced Header */}
      <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="p-3 bg-white/20 backdrop-blur-sm rounded-xl border border-white/20">
              <FolderOpen className="w-6 h-6 text-white" />
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full flex items-center justify-center">
              <Zap className="w-2.5 h-2.5 text-yellow-800" />
            </div>
          </div>
          <div className="text-white">
            <h1 className="text-lg font-bold">Mordea Home</h1>
            <p className="text-sm text-blue-100">Automation Hub</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`group w-full flex items-center gap-3 px-4 py-3 text-left rounded-xl transition-all duration-200 ${
                    isActive
                      ? `bg-${item.color}-50 text-${item.color}-700 border border-${item.color}-200 shadow-sm`
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className={`p-2 rounded-lg transition-colors ${
                    isActive 
                      ? `bg-${item.color}-100` 
                      : 'bg-gray-100 group-hover:bg-gray-200'
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isActive ? `text-${item.color}-600` : 'text-gray-600'
                    }`} />
                  </div>
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <div className={`ml-auto w-2 h-2 bg-${item.color}-500 rounded-full`}></div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Enhanced Help Section */}
      <div className="p-4 border-t border-gray-200">
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-xl border border-blue-200">
          <div className="absolute top-2 right-2">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
              <Star className="w-4 h-4 text-white" />
            </div>
          </div>
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500 rounded-lg">
              <HelpCircle className="w-5 h-5 text-white" />
            </div>
            <span className="text-sm font-semibold text-blue-900">Need Help?</span>
          </div>
          <p className="text-xs text-blue-800 mb-4 leading-relaxed">
            Contact our support team for assistance with setup and configuration of your automation workflow.
          </p>
          <button className="w-full text-xs bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm">
            Get Support
          </button>
        </div>
      </div>
    </div>
  );
}