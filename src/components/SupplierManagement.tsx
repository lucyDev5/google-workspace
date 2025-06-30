import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  FolderOpen, 
  CheckCircle, 
  AlertCircle, 
  Clock,
  Mail,
  Eye,
  Settings,
  Upload,
  Image,
  TrendingUp,
  Package
} from 'lucide-react';

interface Supplier {
  id: string;
  name: string;
  email: string;
  folderId: string;
  status: 'active' | 'pending' | 'inactive';
  lastSync: string;
  productCount: number;
  markup: number;
  avatar: string;
  recentProducts: string[];
}

export default function SupplierManagement() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([
    {
      id: '1',
      name: 'Mordea Home Supplier A',
      email: 'supplier-a@example.com',
      folderId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
      status: 'active',
      lastSync: '2 minutes ago',
      productCount: 247,
      markup: 25,
      avatar: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      recentProducts: [
        'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
        'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
        'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg'
      ]
    },
    {
      id: '2',
      name: 'Mordea Home Supplier B',
      email: 'supplier-b@example.com',
      folderId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
      status: 'active',
      lastSync: '15 minutes ago',
      productCount: 189,
      markup: 30,
      avatar: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
      recentProducts: [
        'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg',
        'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
        'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg'
      ]
    },
    {
      id: '3',
      name: 'Mordea Home Supplier C',
      email: 'supplier-c@example.com',
      folderId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
      status: 'pending',
      lastSync: '1 hour ago',
      productCount: 156,
      markup: 20,
      avatar: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      recentProducts: [
        'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
        'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg'
      ]
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'pending':
        return <Clock className="w-5 h-5 text-amber-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header with Background */}
      <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-8 py-12">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">Supplier Management</h1>
              <p className="text-indigo-100 text-lg">Manage supplier folders and automation settings</p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-all duration-200 border border-white/20"
            >
              <Plus className="w-5 h-5" />
              Add Supplier
            </button>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-white/10 to-transparent rounded-full -translate-y-48 translate-x-48"></div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Search suppliers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm"
        />
      </div>

      {/* Enhanced Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Active Suppliers</p>
              <p className="text-3xl font-bold text-green-600">
                {suppliers.filter(s => s.status === 'active').length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span>All systems operational</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-amber-500 to-amber-600 rounded-xl">
              <Clock className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Pending Setup</p>
              <p className="text-3xl font-bold text-amber-600">
                {suppliers.filter(s => s.status === 'pending').length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-amber-600">
            <AlertCircle className="w-4 h-4" />
            <span>Requires configuration</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-3xl font-bold text-blue-600">
                {suppliers.reduce((sum, s) => sum + s.productCount, 0)}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-600">
            <Upload className="w-4 h-4" />
            <span>Across all suppliers</span>
          </div>
        </div>
      </div>

      {/* Enhanced Suppliers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSuppliers.map((supplier) => (
          <div key={supplier.id} className="group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
            {/* Supplier Header */}
            <div className="relative h-32 bg-gradient-to-br from-blue-500 to-purple-600">
              <div className="absolute inset-0 bg-black opacity-20"></div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl overflow-hidden border-2 border-white shadow-lg">
                    <img
                      src={supplier.avatar}
                      alt={supplier.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-white">
                    <h3 className="font-semibold text-lg">{supplier.name}</h3>
                    <p className="text-sm text-white/80">{supplier.email}</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-4 right-4">
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(supplier.status)}`}>
                  {getStatusIcon(supplier.status)}
                  {supplier.status}
                </div>
              </div>
            </div>

            {/* Supplier Content */}
            <div className="p-6">
              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-gray-900">{supplier.productCount}</p>
                  <p className="text-sm text-gray-600">Products</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <p className="text-2xl font-bold text-green-600">{supplier.markup}%</p>
                  <p className="text-sm text-gray-600">Markup</p>
                </div>
              </div>

              {/* Recent Products Preview */}
              <div className="mb-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Recent Products</h4>
                <div className="flex gap-2">
                  {supplier.recentProducts.slice(0, 3).map((image, index) => (
                    <div key={index} className="w-16 h-16 rounded-lg overflow-hidden">
                      <img
                        src={image}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  {supplier.recentProducts.length > 3 && (
                    <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                      <span className="text-xs text-gray-500">+{supplier.recentProducts.length - 3}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Last Sync */}
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <span>Last sync: {supplier.lastSync}</span>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Active</span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                  <Eye className="w-4 h-4" />
                  View
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                  <Settings className="w-4 h-4" />
                  Config
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors">
                  <Mail className="w-4 h-4" />
                  Email
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Supplier Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-md mx-4 shadow-2xl">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Plus className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Add New Supplier</h3>
              <p className="text-gray-600">Set up a new supplier for automated processing</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Supplier Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter supplier name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="supplier@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Google Drive Folder ID
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Markup Percentage
                </label>
                <input
                  type="number"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="25"
                />
              </div>
            </div>
            
            <div className="flex gap-3 mt-8">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors"
              >
                Add Supplier
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}