import React, { useState } from 'react';
import { 
  Download, 
  Mail, 
  Eye, 
  Plus,
  Minus,
  Calculator,
  FileText,
  Calendar,
  User,
  Star,
  Heart,
  Share2
} from 'lucide-react';

interface QuoteItem {
  id: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  category: string;
  imageUrl: string;
  rating?: number;
}

export default function QuoteSheet() {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([
    {
      id: '1',
      productName: 'Modern Dining Table',
      sku: 'MDT-001',
      quantity: 1,
      unitPrice: 749.99,
      totalPrice: 749.99,
      category: 'Furniture',
      imageUrl: 'https://images.pexels.com/photos/1395967/pexels-photo-1395967.jpeg',
      rating: 4.8
    },
    {
      id: '2',
      productName: 'Leather Sofa Set',
      sku: 'LSS-002',
      quantity: 1,
      unitPrice: 1689.99,
      totalPrice: 1689.99,
      category: 'Furniture',
      imageUrl: 'https://images.pexels.com/photos/1148955/pexels-photo-1148955.jpeg',
      rating: 4.9
    },
    {
      id: '3',
      productName: 'Oak Coffee Table',
      sku: 'OCT-004',
      quantity: 2,
      unitPrice: 437.49,
      totalPrice: 874.98,
      category: 'Furniture',
      imageUrl: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg',
      rating: 4.7
    }
  ]);

  const [clientInfo, setClientInfo] = useState({
    name: 'Premium Home Client',
    email: 'client@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Main Street, Sydney, NSW 2000',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg'
  });

  const [quoteDetails, setQuoteDetails] = useState({
    quoteNumber: 'Q-2024-001',
    validUntil: '2024-02-15',
    terms: 'Net 30 days'
  });

  const subtotal = quoteItems.reduce((sum, item) => sum + item.totalPrice, 0);
  const tax = subtotal * 0.10; // 10% GST
  const total = subtotal + tax;

  const updateQuantity = (id: string, change: number) => {
    setQuoteItems(items =>
      items.map(item =>
        item.id === id
          ? {
              ...item,
              quantity: Math.max(1, item.quantity + change),
              totalPrice: item.unitPrice * Math.max(1, item.quantity + change)
            }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setQuoteItems(items => items.filter(item => item.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 rounded-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-8 py-12">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">Quote Sheet Generator</h1>
              <p className="text-rose-100 text-lg">Professional client-facing quotes with automated markup</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20">
                <Share2 className="w-4 h-4" />
                Share
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20">
                <Mail className="w-4 h-4" />
                Email Quote
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Quote Header */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="flex justify-between items-start mb-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center">
              <FileText className="w-10 h-10 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Mordea Home Australia</h2>
              <p className="text-gray-600 text-lg">Premium Home Furnishing Solutions</p>
              <p className="text-gray-600">Sydney, NSW • info@mordeahome.com.au</p>
            </div>
          </div>
          <div className="text-right bg-gray-50 p-6 rounded-xl">
            <h3 className="text-2xl font-bold text-gray-900 mb-3">QUOTE</h3>
            <div className="space-y-1 text-gray-600">
              <p><span className="font-medium">Quote #:</span> {quoteDetails.quoteNumber}</p>
              <p><span className="font-medium">Date:</span> {new Date().toLocaleDateString()}</p>
              <p><span className="font-medium">Valid Until:</span> {quoteDetails.validUntil}</p>
            </div>
          </div>
        </div>

        {/* Enhanced Client Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-200">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              Client Information
            </h4>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full overflow-hidden">
                <img
                  src={clientInfo.avatar}
                  alt={clientInfo.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-lg text-gray-900">{clientInfo.name}</p>
                <p className="text-gray-600">{clientInfo.email}</p>
              </div>
            </div>
            <div className="space-y-2 text-gray-600">
              <p>{clientInfo.phone}</p>
              <p>{clientInfo.address}</p>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-200">
            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-green-600" />
              Quote Details
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Terms:</span>
                <span className="font-medium">{quoteDetails.terms}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Currency:</span>
                <span className="font-medium">AUD</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Tax:</span>
                <span className="font-medium">GST Included</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Items:</span>
                <span className="font-medium">{quoteItems.length} products</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Quote Items */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-8 py-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-gray-900">Quote Items</h3>
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Calculator className="w-4 h-4" />
              <span>{quoteItems.length} items • ${total.toFixed(2)} total</span>
            </div>
          </div>
        </div>
        
        <div className="p-6">
          <div className="space-y-6">
            {quoteItems.map((item) => (
              <div key={item.id} className="group bg-gray-50 rounded-xl p-6 hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <img
                        src={item.imageUrl}
                        alt={item.productName}
                        className="w-24 h-24 rounded-xl object-cover"
                      />
                      <div className="absolute -top-2 -right-2">
                        <button className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-lg text-gray-900 mb-1">{item.productName}</h4>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-sm text-gray-600">SKU: {item.sku}</span>
                          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                            {item.category}
                          </span>
                          {item.rating && (
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 text-yellow-400 fill-current" />
                              <span className="text-sm text-gray-600">{item.rating}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Remove
                      </button>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-white rounded-lg p-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="text-sm text-gray-600">
                          <span>${item.unitPrice.toFixed(2)} each</span>
                        </div>
                      </div>
                      
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                          ${item.totalPrice.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Quote Summary */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <div className="max-w-md ml-auto">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Quote Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-semibold text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">GST (10%):</span>
              <span className="font-semibold text-gray-900">${tax.toFixed(2)}</span>
            </div>
            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-900">Total:</span>
                <span className="text-2xl font-bold text-blue-600">${total.toFixed(2)} AUD</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 rounded-xl">
            <div className="flex items-center gap-2 text-blue-800 mb-2">
              <Heart className="w-4 h-4" />
              <span className="font-medium">Special Offer</span>
            </div>
            <p className="text-sm text-blue-700">
              Save 5% on orders over $2,000. This quote qualifies for our premium discount!
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Terms and Conditions */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Terms and Conditions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Payment & Delivery</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• This quote is valid for 30 days from the date of issue</p>
              <p>• Prices are in Australian Dollars and include GST</p>
              <p>• Payment terms: Net 30 days from invoice date</p>
              <p>• Delivery times may vary based on product availability</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Quality & Service</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• All products come with manufacturer warranty</p>
              <p>• Professional delivery and setup available</p>
              <p>• Custom orders may require additional lead time</p>
              <p>• 30-day satisfaction guarantee on all items</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}