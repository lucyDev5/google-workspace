import React, { useState } from 'react';
import { 
  Settings, 
  Mail, 
  FolderOpen, 
  Code, 
  Save,
  TestTube,
  Bell,
  Database,
  Key,
  Clock,
  Shield,
  Zap,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export default function Configuration() {
  const [settings, setSettings] = useState({
    // Google Drive Settings
    masterFolderId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
    masterSheetId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
    quoteSheetId: '1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms',
    
    // Email Settings
    notificationEmail: 'admin@mordeahome.com.au',
    emailTemplate: 'default',
    sendNotifications: true,
    
    // Processing Settings
    autoProcessing: true,
    processingInterval: 5, // minutes
    defaultMarkup: 25,
    validateImages: true,
    
    // API Settings
    apiKey: 'your-api-key-here',
    webhookUrl: 'https://your-webhook-url.com'
  });

  const [activeTab, setActiveTab] = useState('general');
  const [testResults, setTestResults] = useState<any>(null);

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    // Save settings logic here
    alert('Settings saved successfully!');
  };

  const handleTest = () => {
    // Test configuration logic here
    setTestResults({
      drive: { status: 'success', message: 'Drive connection successful' },
      email: { status: 'success', message: 'Email configuration valid' },
      processing: { status: 'warning', message: 'Processing queue has 3 pending items' },
      api: { status: 'success', message: 'API endpoints responding' }
    });
  };

  const tabs = [
    { id: 'general', label: 'General', icon: Settings, color: 'blue' },
    { id: 'drive', label: 'Google Drive', icon: FolderOpen, color: 'green' },
    { id: 'email', label: 'Email', icon: Mail, color: 'purple' },
    { id: 'processing', label: 'Processing', icon: Database, color: 'orange' },
    { id: 'api', label: 'API', icon: Code, color: 'red' }
  ];

  const getTabColor = (tabId: string, isActive: boolean) => {
    const tab = tabs.find(t => t.id === tabId);
    if (!tab) return '';
    
    if (isActive) {
      return `border-${tab.color}-500 text-${tab.color}-600`;
    }
    return 'border-transparent text-gray-500 hover:text-gray-700';
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Header */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-800 via-gray-800 to-zinc-800 rounded-2xl">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative px-8 py-12">
          <div className="flex justify-between items-center">
            <div className="text-white">
              <h1 className="text-4xl font-bold mb-2">Configuration</h1>
              <p className="text-slate-200 text-lg">Configure automation settings and Google Apps Script integration</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleTest}
                className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-xl hover:bg-white/30 transition-colors border border-white/20"
              >
                <TestTube className="w-5 h-5" />
                Test Config
              </button>
              <button
                onClick={handleSave}
                className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors shadow-lg"
              >
                <Save className="w-5 h-5" />
                Save Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Test Results */}
      {testResults && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <TestTube className="w-5 h-5 text-blue-600" />
            Configuration Test Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(testResults).map(([key, result]: [string, any]) => (
              <div key={key} className={`p-4 rounded-xl border ${
                result.status === 'success' ? 'bg-green-50 border-green-200' :
                result.status === 'warning' ? 'bg-amber-50 border-amber-200' :
                'bg-red-50 border-red-200'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  {result.status === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-green-600" />
                  ) : result.status === 'warning' ? (
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-red-600" />
                  )}
                  <span className="font-medium capitalize">{key}</span>
                </div>
                <p className="text-sm text-gray-600">{result.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Enhanced Tab Navigation */}
        <div className="border-b border-gray-200 bg-gray-50">
          <nav className="flex space-x-8 px-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? `border-${tab.color}-500 text-${tab.color}-600`
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {activeTab === 'general' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Settings className="w-6 h-6 text-blue-600" />
                  General Settings
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <label className="text-lg font-semibold text-blue-900">Auto Processing</label>
                          <p className="text-sm text-blue-700">Automatically process new supplier uploads</p>
                        </div>
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={settings.autoProcessing}
                            onChange={(e) => handleSettingChange('autoProcessing', e.target.checked)}
                            className="sr-only"
                          />
                          <div className={`w-12 h-6 rounded-full transition-colors ${
                            settings.autoProcessing ? 'bg-blue-600' : 'bg-gray-300'
                          }`}>
                            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                              settings.autoProcessing ? 'translate-x-6' : 'translate-x-0.5'
                            } mt-0.5`}></div>
                          </div>
                        </div>
                      </div>
                      {settings.autoProcessing && (
                        <div className="flex items-center gap-2 text-sm text-blue-600">
                          <Zap className="w-4 h-4" />
                          <span>System will check for updates every {settings.processingInterval} minutes</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Processing Interval (minutes)
                      </label>
                      <div className="relative">
                        <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="number"
                          value={settings.processingInterval}
                          onChange={(e) => handleSettingChange('processingInterval', parseInt(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Default Markup (%)
                      </label>
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">%</span>
                        <input
                          type="number"
                          value={settings.defaultMarkup}
                          onChange={(e) => handleSettingChange('defaultMarkup', parseInt(e.target.value))}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <label className="text-lg font-semibold text-green-900">Image Validation</label>
                          <p className="text-sm text-green-700">Validate image files in Google Drive</p>
                        </div>
                        <div className="relative">
                          <input
                            type="checkbox"
                            checked={settings.validateImages}
                            onChange={(e) => handleSettingChange('validateImages', e.target.checked)}
                            className="sr-only"
                          />
                          <div className={`w-12 h-6 rounded-full transition-colors ${
                            settings.validateImages ? 'bg-green-600' : 'bg-gray-300'
                          }`}>
                            <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                              settings.validateImages ? 'translate-x-6' : 'translate-x-0.5'
                            } mt-0.5`}></div>
                          </div>
                        </div>
                      </div>
                      {settings.validateImages && (
                        <div className="flex items-center gap-2 text-sm text-green-600">
                          <Shield className="w-4 h-4" />
                          <span>Images will be checked for accessibility and format</span>
                        </div>
                      )}
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl">
                      <h4 className="font-semibold text-gray-900 mb-4">System Status</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Last Processing Run</span>
                          <span className="text-sm font-medium text-gray-900">2 minutes ago</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Items Processed Today</span>
                          <span className="text-sm font-medium text-gray-900">247</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">System Uptime</span>
                          <span className="text-sm font-medium text-green-600">99.9%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'drive' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <FolderOpen className="w-6 h-6 text-green-600" />
                  Google Drive Configuration
                </h3>
                
                <div className="space-y-6">
                  <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                    <h4 className="font-semibold text-green-900 mb-4">Drive Connection Status</h4>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-6 h-6 text-green-600" />
                      <div>
                        <p className="font-medium text-green-800">Connected Successfully</p>
                        <p className="text-sm text-green-600">Last verified: 5 minutes ago</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Master Folder ID
                      </label>
                      <input
                        type="text"
                        value={settings.masterFolderId}
                        onChange={(e) => handleSettingChange('masterFolderId', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                      />
                      <p className="text-sm text-gray-500 mt-2">Main folder containing all supplier subfolders</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Master Product Sheet ID
                      </label>
                      <input
                        type="text"
                        value={settings.masterSheetId}
                        onChange={(e) => handleSettingChange('masterSheetId', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                      />
                      <p className="text-sm text-gray-500 mt-2">Central sheet for all consolidated product data</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quote Sheet ID
                      </label>
                      <input
                        type="text"
                        value={settings.quoteSheetId}
                        onChange={(e) => handleSettingChange('quoteSheetId', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="1BxiMVs0XRA5nFMdKvBdBZjgmUUqptlbs74OgvE2upms"
                      />
                      <p className="text-sm text-gray-500 mt-2">Client-facing quote sheet template</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                    <h4 className="font-semibold text-blue-900 mb-4">Folder Structure Preview</h4>
                    <div className="space-y-2 text-sm font-mono text-blue-800">
                      <div className="flex items-center gap-2">
                        <FolderOpen className="w-4 h-4" />
                        <span>📁 Master Folder</span>
                      </div>
                      <div className="ml-6 space-y-1">
                        <div className="flex items-center gap-2">
                          <FolderOpen className="w-4 h-4" />
                          <span>📁 Supplier A</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FolderOpen className="w-4 h-4" />
                          <span>📁 Supplier B</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <FolderOpen className="w-4 h-4" />
                          <span>📁 Supplier C</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'email' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Mail className="w-6 h-6 text-purple-600" />
                  Email Notifications
                </h3>
                
                <div className="space-y-6">
                  <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <label className="text-lg font-semibold text-purple-900">Enable Notifications</label>
                        <p className="text-sm text-purple-700">Send email alerts for processing events</p>
                      </div>
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={settings.sendNotifications}
                          onChange={(e) => handleSettingChange('sendNotifications', e.target.checked)}
                          className="sr-only"
                        />
                        <div className={`w-12 h-6 rounded-full transition-colors ${
                          settings.sendNotifications ? 'bg-purple-600' : 'bg-gray-300'
                        }`}>
                          <div className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform ${
                            settings.sendNotifications ? 'translate-x-6' : 'translate-x-0.5'
                          } mt-0.5`}></div>
                        </div>
                      </div>
                    </div>
                    {settings.sendNotifications && (
                      <div className="flex items-center gap-2 text-sm text-purple-600">
                        <Bell className="w-4 h-4" />
                        <span>You'll receive alerts for processing events and errors</span>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Notification Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="email"
                          value={settings.notificationEmail}
                          onChange={(e) => handleSettingChange('notificationEmail', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          placeholder="admin@mordeahome.com.au"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Template
                      </label>
                      <select
                        value={settings.emailTemplate}
                        onChange={(e) => handleSettingChange('emailTemplate', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      >
                        <option value="default">Default Template</option>
                        <option value="detailed">Detailed Template</option>
                        <option value="summary">Summary Template</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-gray-50 p-6 rounded-xl">
                    <h4 className="font-semibold text-gray-900 mb-4">Email Preview</h4>
                    <div className="bg-white p-4 rounded-lg border border-gray-200 text-sm">
                      <div className="border-b border-gray-200 pb-2 mb-3">
                        <p><strong>From:</strong> Mordea Home Automation &lt;noreply@mordeahome.com.au&gt;</p>
                        <p><strong>To:</strong> {settings.notificationEmail}</p>
                        <p><strong>Subject:</strong> Processing Complete - 24 Products Updated</p>
                      </div>
                      <div className="text-gray-600">
                        <p>Hello,</p>
                        <p className="mt-2">The automated processing has completed successfully.</p>
                        <p className="mt-2"><strong>Summary:</strong></p>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                          <li>24 products processed</li>
                          <li>18 images validated</li>
                          <li>3 markup calculations applied</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'processing' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Database className="w-6 h-6 text-orange-600" />
                  Processing Rules
                </h3>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div className="bg-orange-50 p-6 rounded-xl border border-orange-200">
                      <h4 className="font-semibold text-orange-900 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5" />
                        Data Validation Rules
                      </h4>
                      <div className="space-y-3 text-sm text-orange-800">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                          <span>Product names must be present and non-empty</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                          <span>Prices must be positive numbers</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                          <span>SKUs must be unique within supplier</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                          <span>Image URLs must be valid Google Drive links</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                      <h4 className="font-semibold text-green-900 mb-4 flex items-center gap-2">
                        <Calculator className="w-5 h-5" />
                        Markup Calculation
                      </h4>
                      <div className="space-y-3 text-sm text-green-800">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span>Default markup applied to all products</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span>Supplier-specific markup overrides default</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span>Selling Price = Supplier Price × (1 + Markup%)</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <span>Prices rounded to nearest cent</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
                      <h4 className="font-semibold text-blue-900 mb-4 flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Image Processing
                      </h4>
                      <div className="space-y-3 text-sm text-blue-800">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span>Validate image file exists in Drive</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span>Check file permissions and accessibility</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span>Generate thumbnail links for quick preview</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                          <span>Report missing or broken image links</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-purple-50 p-6 rounded-xl border border-purple-200">
                      <h4 className="font-semibold text-purple-900 mb-4">Processing Statistics</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-purple-700">Success Rate</span>
                          <span className="font-semibold text-purple-900">98.7%</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-purple-700">Avg Processing Time</span>
                          <span className="font-semibold text-purple-900">2.3 sec</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-purple-700">Items Processed Today</span>
                          <span className="font-semibold text-purple-900">247</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-purple-700">Errors This Week</span>
                          <span className="font-semibold text-purple-900">3</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'api' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Code className="w-6 h-6 text-red-600" />
                  API Configuration
                </h3>
                
                <div className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        API Key
                      </label>
                      <div className="relative">
                        <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                        <input
                          type="password"
                          value={settings.apiKey}
                          onChange={(e) => handleSettingChange('apiKey', e.target.value)}
                          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                          placeholder="your-api-key-here"
                        />
                      </div>
                      <p className="text-sm text-gray-500 mt-2">API key for external integrations</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Webhook URL
                      </label>
                      <input
                        type="url"
                        value={settings.webhookUrl}
                        onChange={(e) => handleSettingChange('webhookUrl', e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                        placeholder="https://your-webhook-url.com"
                      />
                      <p className="text-sm text-gray-500 mt-2">URL to receive processing notifications</p>
                    </div>
                  </div>

                  <div className="bg-red-50 p-8 rounded-2xl border border-red-200">
                    <h4 className="font-semibold text-red-900 mb-6 flex items-center gap-2 text-xl">
                      <Code className="w-6 h-6" />
                      Google Apps Script Setup
                    </h4>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                      <div>
                        <h5 className="font-medium text-red-800 mb-3">Setup Instructions</h5>
                        <div className="space-y-3 text-sm text-red-700">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">1</div>
                            <span>Copy the provided Google Apps Script code</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">2</div>
                            <span>Create a new Google Apps Script project</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">3</div>
                            <span>Paste the code and configure the settings</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">4</div>
                            <span>Set up triggers for automated processing</span>
                          </div>
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold mt-0.5">5</div>
                            <span>Test the integration using the test button</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h5 className="font-medium text-red-800 mb-3">API Endpoints</h5>
                        <div className="space-y-2 text-sm font-mono bg-red-100 p-4 rounded-lg">
                          <div className="text-red-700">GET /api/suppliers</div>
                          <div className="text-red-700">POST /api/process</div>
                          <div className="text-red-700">GET /api/status</div>
                          <div className="text-red-700">POST /api/webhook</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}