import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit, 
  Image,
  DollarSign,
  Calendar,
  Tag,
  ExternalLink,
  Star,
  TrendingUp,
  Package
} from 'lucide-react';

interface Product {
  id: string;
  name: string;
  supplier: string;
  category: string;
  supplierPrice: number;
  markup: number;
  sellingPrice: number;
  imageUrl: string;
  imageStatus: 'validated' | 'pending' | 'error';
  lastUpdated: string;
  sku: string;
  description: string;
  rating?: number;
  featured?: boolean;
}

export default function MasterProductSheet() {
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Modern Dining Table',
      supplier: 'Mordea Home Supplier A',
      category: 'Furniture',
      supplierPrice: 599.99,
      markup: 25,
      sellingPrice: 749.99,
      imageUrl: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      imageStatus: 'validated',
      lastUpdated: '2 hours ago',
      sku: 'MDT-001',
      description: 'Elegant modern dining table with oak finish',
      rating: 4.8,
      featured: true
    },
    {
      id: '2',
      name: 'Leather Sofa Set',
      supplier: 'Mordea Home Supplier B',
      category: 'Furniture',
      supplierPrice: 1299.99,
      markup: 30,
      sellingPrice: 1689.99,
      imageUrl: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
      imageStatus: 'validated',
      lastUpdated: '4 hours ago',
      sku: 'LSS-002',
      description: 'Premium leather sofa set with modern design',
      rating: 4.9,
      featured: true
    },
    {
      id: '3',
      name: 'Ceramic Vase Collection',
      supplier: 'Mordea Home Supplier C',
      category: 'Decor',
      supplierPrice: 89.99,
      markup: 20,
      sellingPrice: 107.99,
      imageUrl: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      imageStatus: 'pending',
      lastUpdated: '1 day ago',
      sku: 'CVC-003',
      description: 'Handcrafted ceramic vase collection',
      rating: 4.6
    },
    {
      id: '4',
      name: 'Oak Coffee Table',
      supplier: 'Mordea Home Supplier A',
      category: 'Furniture',
      supplierPrice: 349.99,
      markup: 25,
      sellingPrice: 437.49,
      imageUrl: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      imageStatus: 'validated',
      lastUpdated: '6 hours ago',
      sku: 'OCT-004',
      description: 'Rustic oak coffee table with storage',
      rating: 4.7
    },
    {
      id: '5',
      name: 'Designer Floor Lamp',
      supplier: 'Mordea Home Supplier B',
      category: 'Lighting',
      supplierPrice: 199.99,
      markup: 30,
      sellingPrice: 259.99,
      imageUrl: 'https://images.pexels.com/photos/2062426/pexels-photo-2062426.jpeg',
      imageStatus: 'validated',
      lastUpdated: '8 hours ago',
      sku: 'DFL-005',
      description: 'Contemporary floor lamp with adjustable height',
      rating: 4.5
    },
    {
      id: '6',
      name: 'Velvet Accent Chair',
      supplier: 'Mordea Home Supplier C',
      category: 'Furniture',
      supplierPrice: 449.99,
      markup: 20,
      sellingPrice: 539.99,
      imageUrl: 'https://images.pexels.com/photos/586744/pexels-photo-586744.jpeg',
      imageStatus: 'validated',
      lastUpdated: '12 hours ago',
      sku: 'VAC-006',
      description: 'Luxurious velvet accent chair in emerald green',
      rating: 4.8,
      featured: true
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSupplier, setSelectedSupplier] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const categories = ['all', 'Furniture', 'Decor', 'Lighting', 'Textiles'];
  const suppliers = ['all', 'Mordea Home Supplier A', 'Mordea Home Supplier B', 'Mordea Home Supplier C'];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSupplier = selectedSupplier === 'all' || product.supplier === selectedSupplier;
    
    return matchesSearch && matchesCategory && matchesSupplier;
  });

  const getImageStatusColor = (status: string) => {
    switch (status) {
      case 'validated':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-amber-100 text-amber-800';
      default:
        return 'bg-red-100 text-red-800';
    }
  };

  const getImageStatusIcon = (status: string) => {
    switch (status) {
      case 'validated':
        return <Eye className="w-4 h-4 text-green-600" />;
      case 'pending':
        return <Calendar className="w-4 h-4 text-amber-600" />;
      default:
        return <ExternalLink className="w-4 h-4 text-red-600" />;
    }
  };

  const featuredProducts = products.filter(p => p.featured);

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-8 py-12">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">Master Product Sheet</h1>
              <p className="text-emerald-100 text-lg">Centralized product data with automated processing</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={() => setViewMode(viewMode === 'grid' ? 'table' : 'grid')}
                className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20"
              >
                <Package className="w-4 h-4" />
                {viewMode === 'grid' ? 'Table View' : 'Grid View'}
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20">
                <Download className="w-4 h-4" />
                Export to Excel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products Carousel */}
      {featuredProducts.length > 0 && (
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
          <div className="flex items-center gap-2 mb-6">
            <Star className="w-6 h-6 text-yellow-500" />
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative overflow-hidden rounded-xl">
                <div className="aspect-w-16 aspect-h-12">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm">{product.rating}</span>
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                  <p className="text-sm text-white/80 mb-2">{product.supplier}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold">${product.sellingPrice}</span>
                    <span className="text-sm bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                      {product.markup}% markup
                    </span>
                  </div>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
              <Tag className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Total Products</p>
              <p className="text-3xl font-bold text-gray-900">{products.length}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-blue-600">
            <TrendingUp className="w-4 h-4" />
            <span>+12 this week</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-green-500 to-green-600 rounded-xl">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Avg. Markup</p>
              <p className="text-3xl font-bold text-green-600">
                {Math.round(products.reduce((sum, p) => sum + p.markup, 0) / products.length)}%
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-green-600">
            <DollarSign className="w-4 h-4" />
            <span>Optimized pricing</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl">
              <Image className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Images Validated</p>
              <p className="text-3xl font-bold text-purple-600">
                {products.filter(p => p.imageStatus === 'validated').length}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-purple-600">
            <Eye className="w-4 h-4" />
            <span>Quality assured</span>
          </div>
        </div>

        <div className="group bg-white p-6 rounded-2xl shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-300">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
              <DollarSign className="w-6 h-6 text-white" />
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-3xl font-bold text-orange-600">
                ${Math.round(products.reduce((sum, p) => sum + p.sellingPrice, 0) / 1000)}K
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-orange-600">
            <TrendingUp className="w-4 h-4" />
            <span>Inventory value</span>
          </div>
        </div>
      </div>

      {/* Enhanced Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div className="flex gap-4">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>
            
            <select
              value={selectedSupplier}
              onChange={(e) => setSelectedSupplier(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {suppliers.map(supplier => (
                <option key={supplier} value={supplier}>
                  {supplier === 'all' ? 'All Suppliers' : supplier}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Products Display */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300">
              <div className="relative">
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded-full ${getImageStatusColor(product.imageStatus)}`}>
                    {getImageStatusIcon(product.imageStatus)}
                    {product.imageStatus}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                    {product.category}
                  </span>
                </div>
                {product.featured && (
                  <div className="absolute bottom-4 right-4">
                    <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                      <Star className="w-5 h-5 text-white" />
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="font-semibold text-lg text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{product.supplier}</p>
                  <p className="text-xs text-gray-500">SKU: {product.sku}</p>
                </div>

                {product.rating && (
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-medium">{product.rating}</span>
                    </div>
                  </div>
                )}

                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Cost:</span>
                    <span className="font-medium">${product.supplierPrice}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Markup:</span>
                    <span className="font-medium text-green-600">{product.markup}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Sell Price:</span>
                    <span className="font-bold text-lg text-blue-600">${product.sellingPrice}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors">
                    <Eye className="w-4 h-4" />
                    View
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-50 text-gray-600 rounded-lg hover:bg-gray-100 transition-colors">
                    <Edit className="w-4 h-4" />
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Supplier
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Pricing
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Images
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Updated
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-12 w-12">
                          <img
                            className="h-12 w-12 rounded-xl object-cover"
                            src={product.imageUrl}
                            alt={product.name}
                          />
                        </div>
                        <div className="ml-4">
                          <div className="flex items-center gap-2">
                            <div className="text-sm font-medium text-gray-900">{product.name}</div>
                            {product.featured && <Star className="w-4 h-4 text-yellow-400 fill-current" />}
                          </div>
                          <div className="text-sm text-gray-500">SKU: {product.sku}</div>
                          <div className="text-xs text-gray-400 mt-1">
                            <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                              {product.category}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{product.supplier}</div>
                      {product.rating && (
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 text-yellow-400 fill-current" />
                          <span className="text-xs text-gray-500">{product.rating}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">Cost:</span>
                          <span className="font-medium">${product.supplierPrice}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-gray-500">Sell:</span>
                          <span className="font-medium text-green-600">${product.sellingPrice}</span>
                          <span className="text-xs text-gray-400">({product.markup}%)</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        {getImageStatusIcon(product.imageStatus)}
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getImageStatusColor(product.imageStatus)}`}>
                          {product.imageStatus}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {product.lastUpdated}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <button className="text-blue-600 hover:text-blue-900 p-1 rounded">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900 p-1 rounded">
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}