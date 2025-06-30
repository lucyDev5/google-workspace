import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  FileText, 
  Users, 
  Mail, 
  Settings, 
  FolderOpen,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  RefreshCw,
  Image,
  Package,
  DollarSign,
  Eye
} from 'lucide-react';

interface DashboardStats {
  totalSuppliers: number;
  pendingProcessing: number;
  processedToday: number;
  totalProducts: number;
  activeMonitoring: boolean;
  lastProcessed: string;
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalSuppliers: 12,
    pendingProcessing: 3,
    processedToday: 8,
    totalProducts: 1247,
    activeMonitoring: true,
    lastProcessed: '2 minutes ago'
  });

  const [isProcessing, setIsProcessing] = useState(false);

  const handleRefresh = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setStats(prev => ({
        ...prev,
        pendingProcessing: Math.max(0, prev.pendingProcessing - 1),
        processedToday: prev.processedToday + 1,
        lastProcessed: 'Just now'
      }));
      setIsProcessing(false);
    }, 2000);
  };

  const recentProducts = [
    {
      name: 'Modern Dining Table',
      image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      supplier: 'Supplier A',
      price: '$749.99'
    },
    {
      name: 'Leather Sofa Set',
      image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
      supplier: 'Supplier B',
      price: '$1,689.99'
    },
    {
      name: 'Ceramic Vase Collection',
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      supplier: 'Supplier C',
      price: '$107.99'
    },
    {
      name: 'Oak Coffee Table',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      supplier: 'Supplier A',
      price: '$459.99'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section with Background */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-transparent"></div>
        <div className="relative px-8 py-12">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">Automation Dashboard</h1>
              <p className="text-blue-100 text-lg mb-6">Google Workspace Supplier Product Automation</p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-medium">System Active</span>
                </div>
                <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">Last sync: {stats.lastProcessed}</span>
                </div>
              </div>
            </div>
            <div className="hidden lg:block">
              <div className="relative">
                <div className="w-32 h-32 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <FolderOpen className="w-16 h-16 text-white/80" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/5 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      </div>

      {/* Action Bar */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button
            onClick={handleRefresh}
            disabled={isProcessing}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 transform hover:scale-105"
          >
            <RefreshCw className={`w-5 h-5 ${isProcessing ? 'animate-spin' : ''}`} />
            {isProcessing ? 'Processing...' : 'Refresh Data'}
          </button>
          <div className="flex items-center gap-2 text-gray-600">
            <Image className="w-5 h-5" />
            <span className="text-sm font-medium">Auto-processing enabled</span>
          </div>
        </div>
      </div>

      {/* Enhanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-blue-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Total Suppliers</p>
              <p className="text-3xl font-bold text-gray-900">{stats.totalSuppliers}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>+2 this month</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-amber-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Pending Processing</p>
              <p className="text-3xl font-bold text-amber-600">{stats.pendingProcessing}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-amber-600">
            <AlertCircle className="w-4 h-4" />
            <span>Requires attention</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-green-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Processed Today</p>
              <p className="text-3xl font-bold text-green-600">{stats.processedToday}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <CheckCircle className="w-4 h-4" />
            <span>All up to date</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300 hover:border-purple-200">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-3xl font-bold text-purple-600">{stats.totalProducts}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-purple-600">
            <TrendingUp className="w-4 h-4" />
            <span>+47 this week</span>
          </div>
        </div>
      </div>

      {/* Recent Products Showcase */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Recently Processed Products</h2>
            <p className="text-gray-600 mt-1">Latest products added to the master sheet</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
            <Eye className="w-4 h-4" />
            View All
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {recentProducts.map((product, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-xl mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    <span className="font-semibold">{product.price}</span>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600">{product.supplier}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Monitoring Status */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">System Monitoring</h2>
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
            stats.activeMonitoring 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            <div className={`w-2 h-2 rounded-full ${
              stats.activeMonitoring ? 'bg-green-600 animate-pulse' : 'bg-red-600'
            }`} />
            {stats.activeMonitoring ? 'All Systems Active' : 'System Inactive'}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
            <div className="absolute top-4 right-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                <FolderOpen className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mb-4">
              <h3 className="font-semibold text-blue-900 mb-2">Drive Folders</h3>
              <p className="text-2xl font-bold text-blue-800">12</p>
              <p className="text-sm text-blue-700">folders monitored</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-blue-600">
              <CheckCircle className="w-4 h-4" />
              <span>All accessible</span>
            </div>
          </div>
          
          <div className="relative p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
            <div className="absolute top-4 right-4">
              <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mb-4">
              <h3 className="font-semibold text-green-900 mb-2">Product Sheets</h3>
              <p className="text-2xl font-bold text-green-800">847</p>
              <p className="text-sm text-green-700">sheets processed</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <Clock className="w-4 h-4" />
              <span>Latest: {stats.lastProcessed}</span>
            </div>
          </div>
          
          <div className="relative p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
            <div className="absolute top-4 right-4">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="mb-4">
              <h3 className="font-semibold text-purple-900 mb-2">Notifications</h3>
              <p className="text-2xl font-bold text-purple-800">24</p>
              <p className="text-sm text-purple-700">alerts sent today</p>
            </div>
            <div className="flex items-center gap-2 text-sm text-purple-600">
              <CheckCircle className="w-4 h-4" />
              <span>Email alerts active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Recent Activity */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Processing Activity</h2>
        <div className="space-y-4">
          {[
            { 
              supplier: 'Supplier ABC', 
              action: 'New product sheet processed', 
              time: '2 min ago', 
              status: 'success',
              image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
              count: '24 products'
            },
            { 
              supplier: 'Supplier XYZ', 
              action: 'Images validated and processed', 
              time: '15 min ago', 
              status: 'success',
              image: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
              count: '18 images'
            },
            { 
              supplier: 'Supplier DEF', 
              action: 'Markup applied to products', 
              time: '32 min ago', 
              status: 'success',
              image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
              count: '31 items'
            },
            { 
              supplier: 'Supplier GHI', 
              action: 'Validation error - missing images', 
              time: '1 hour ago', 
              status: 'warning',
              image: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
              count: '3 errors'
            }
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
              <div className="flex-shrink-0">
                <img
                  src={activity.image}
                  alt=""
                  className="w-12 h-12 rounded-lg object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <div className={`w-2 h-2 rounded-full ${
                    activity.status === 'success' ? 'bg-green-500' : 'bg-amber-500'
                  }`} />
                  <h4 className="font-semibold text-gray-900">{activity.supplier}</h4>
                  <span className="text-sm text-gray-500">{activity.count}</span>
                </div>
                <p className="text-sm text-gray-600">{activity.action}</p>
              </div>
              <div className="text-right">
                <span className="text-sm text-gray-500">{activity.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}