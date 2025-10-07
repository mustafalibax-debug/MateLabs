import React, { useState, useEffect } from 'react';
import { 
  Monitor, 
  Wrench, 
  Package, 
  Users, 
  DollarSign, 
  Bell, 
  FileText, 
  Shield, 
  Cloud, 
  Zap, 
  CheckCircle, 
  Mail, 
  MessageCircle, 
  MapPin,
  ArrowDown,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [expandedProduct, setExpandedProduct] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'managemate', 'products', 'why-choose', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const toggleProductDetails = (productId: string) => {
    setExpandedProduct(prevExpanded => prevExpanded === productId ? null : productId);
  };

  const openWhatsAppDemo = () => {
    const message = "Hey,%20I%20would%20like%20to%20book%20a%20demo%20to%20see%20how%20your%20system%20can%20help%20my%20business";
    window.open(`https://wa.me/254702067286?text=${message}`, '_blank');
  };

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Monitor className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">MateLabs</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button 
                onClick={() => scrollToSection('hero')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'hero' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('managemate')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'managemate' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                ManageMate
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className={`text-sm font-medium transition-colors ${
                  activeSection === 'products' ? 'text-blue-600' : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                onClick={openWhatsAppDemo}
              >
                FREE DEMO
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-700 hover:text-blue-600 transition-colors"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button 
                onClick={() => scrollToSection('hero')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('managemate')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                ManageMate
              </button>
              <button 
                onClick={() => scrollToSection('products')}
                className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="block w-full text-left px-3 py-2 text-base font-medium bg-blue-600 text-white hover:bg-blue-700 rounded-md"
                onClick={openWhatsAppDemo}
              >
                FREE DEMO
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section 
        id="hero" 
        className="min-h-screen flex items-center bg-gradient-to-br from-sky-400 via-white to-rose-900 pt-16 px-4"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <Monitor className="h-12 w-12 sm:h-16 sm:w-16 text-blue-600" />
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900">
                MateLabs
              </h1>
            </div>
            
            <h2 className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-4 max-w-2xl mx-auto px-4">
              All your management solutions in one place
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto px-4">
              Tell us your symptoms, we treat your business.
            </p>
            
            <button 
              onClick={openWhatsAppDemo}
              className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              FREE DEMO
            </button>
            
            <div className="mt-8 sm:mt-12 animate-bounce">
              <ArrowDown 
                className="h-8 w-8 text-gray-500 mx-auto cursor-pointer" 
                onClick={() => scrollToSection('managemate')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ManageMate Section */}
      <section id="managemate" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
              ManageMate – Tenant Management Made Simple
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Your complete solution for tenant management. From rent collection to repairs, 
              ManageMate puts everything in one easy dashboard.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12 sm:mb-16">
            <div>
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <Users className="h-12 w-12 text-blue-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    Tenant Onboarding & Profiles
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    Streamlined tenant registration and comprehensive profile management.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <DollarSign className="h-12 w-12 text-green-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    Rent Tracking & Payments
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    Automated rent collection with real-time payment tracking.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <Bell className="h-12 w-12 text-yellow-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    Automated Reminders
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    Smart notifications for rent due dates and important updates.
                  </p>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
                  <FileText className="h-12 w-12 text-purple-600 mb-4" />
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    Accounting & Audit
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600">
                    Complete financial reporting and audit trail capabilities.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl mt-8 lg:mt-0">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">Pricing Plans</h3>
              
              <div className="space-y-4">
                <div className="border border-gray-200 rounded-xl p-4 sm:p-6 hover:border-blue-300 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900">Standard Package</h4>
                      <p className="text-sm sm:text-base text-gray-600">Essential tenant management features</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xl sm:text-2xl font-bold text-blue-600">$5</span>
                      <span className="text-gray-600">/user</span>
                      <p className="text-sm text-gray-500">70 user minimum</p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-blue-300 rounded-xl p-4 sm:p-6 bg-blue-50">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900">Standard + Audit</h4>
                      <p className="text-sm sm:text-base text-gray-600">Includes comprehensive audit features</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xl sm:text-2xl font-bold text-blue-600">$7.99</span>
                      <span className="text-gray-600">/user</span>
                      <p className="text-sm text-gray-500">70 user minimum</p>
                    </div>
                  </div>
                </div>
                
                <div className="border border-purple-300 rounded-xl p-4 sm:p-6 bg-purple-50">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center space-y-2 sm:space-y-0">
                    <div>
                      <h4 className="text-base sm:text-lg font-semibold text-gray-900">Full Suite</h4>
                      <p className="text-sm sm:text-base text-gray-600">Standard + Audit + Repair integration</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="text-xl sm:text-2xl font-bold text-purple-600">$12.99</span>
                      <span className="text-gray-600">/user</span>
                      <p className="text-sm text-gray-500">70 user minimum</p>
                    </div>
                  </div>
                </div>
                
                <div className="text-center pt-4">
                  <p className="text-sm sm:text-base text-gray-600 mb-4">Single user pricing available by request</p>
                  <button 
                    onClick={openWhatsAppDemo}
                    className="bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-semibold w-full sm:w-auto"
                  >
                    Book FREE DEMO
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Showcase */}
      <section id="products" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-50 via-white to-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
              Our Complete Solution Suite
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              Three powerful products designed to handle every aspect of your business management needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* RepairMate */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 sm:col-span-2 lg:col-span-1">
              <div className="text-center mb-6">
                <Wrench className="h-16 w-16 text-orange-600 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">RepairMate</h3>
                <p className="text-base sm:text-lg text-gray-600 font-medium">
                  "You break it, we fix it."
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm sm:text-base">
                  <span className="text-gray-700 font-medium">Homes</span>
                  <span className="font-semibold text-orange-600">$30/year</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm sm:text-base">
                  <span className="text-gray-700 font-medium">Apartments</span>
                  <span className="font-semibold text-orange-600">$500/year</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm sm:text-base">
                  <span className="text-gray-700 font-medium">Offices</span>
                  <span className="font-semibold text-orange-600">$75/year</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg text-sm sm:text-base">
                  <span className="text-gray-700 font-medium">Small Businesses</span>
                  <span className="font-semibold text-orange-600">$100/year</span>
                </div>
              </div>
              
              <button 
                onClick={() => toggleProductDetails('repairmate')}
                className="w-full mt-6 bg-orange-600 text-white py-2 sm:py-3 rounded-lg hover:bg-orange-700 transition-colors text-sm sm:text-base font-semibold"
              >
                Learn More
              </button>
              
              {expandedProduct === 'repairmate' && (
                <div className="mt-6 p-4 bg-orange-50 rounded-lg border border-orange-200">
                  <h4 className="font-semibold text-gray-900 mb-3">What RepairMate Can Do For You:</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h5 className="font-medium text-orange-800">Homes ($30/year):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Basic repair request tracking</li>
                        <li>Contractor contact management</li>
                        <li>Simple maintenance scheduling</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-orange-800">Apartments ($500/year):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Multi-unit repair management</li>
                        <li>Tenant repair request portal</li>
                        <li>Contractor scheduling & dispatch</li>
                        <li>Cost tracking & budgeting</li>
                        <li>Emergency repair protocols</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-orange-800">Offices ($75/year):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Equipment maintenance tracking</li>
                        <li>Facility repair management</li>
                        <li>Vendor coordination</li>
                        <li>Preventive maintenance scheduling</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-orange-800">Small Businesses ($100/year):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Comprehensive asset management</li>
                        <li>Multi-location repair coordination</li>
                        <li>Advanced reporting & analytics</li>
                        <li>Integration with accounting systems</li>
                        <li>Custom repair workflows</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* InventaMate */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center mb-6">
                <Package className="h-16 w-16 text-green-600 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">InventaMate</h3>
                <p className="text-base sm:text-lg text-gray-600 font-medium">
                  "Stock keeping and tracking done right."
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-gray-50 rounded-lg space-y-2 sm:space-y-0">
                  <div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Standard</span>
                    <p className="text-sm text-gray-500">Basic inventory management</p>
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-green-600">$30</span>
                </div>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-green-50 rounded-lg border border-green-200 space-y-2 sm:space-y-0">
                  <div>
                    <span className="text-sm sm:text-base text-gray-700 font-medium">Standard + Audit</span>
                    <p className="text-sm text-gray-500">With comprehensive reporting</p>
                  </div>
                  <span className="text-sm sm:text-base font-semibold text-green-600">$45</span>
                </div>
              </div>
              
              <button 
                onClick={() => toggleProductDetails('inventamate')}
                className="w-full mt-6 bg-green-600 text-white py-2 sm:py-3 rounded-lg hover:bg-green-700 transition-colors text-sm sm:text-base font-semibold"
              >
                Learn More
              </button>
              
              {expandedProduct === 'inventamate' && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h4 className="font-semibold text-gray-900 mb-3">What InventaMate Can Do For You:</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h5 className="font-medium text-green-800">Standard Package ($30):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Basic inventory tracking</li>
                        <li>Stock level monitoring</li>
                        <li>Simple reorder alerts</li>
                        <li>Product categorization</li>
                        <li>Basic reporting dashboard</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-green-800">Standard + Audit ($45):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Everything in Standard, plus:</li>
                        <li>Comprehensive audit trails</li>
                        <li>Advanced analytics & insights</li>
                        <li>Custom reporting tools</li>
                        <li>Compliance tracking</li>
                        <li>Historical data analysis</li>
                        <li>Multi-location inventory sync</li>
                        <li>Integration with accounting systems</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ManageMate */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-blue-200 sm:col-span-2 lg:col-span-1">
              <div className="text-center mb-6">
                <Monitor className="h-16 w-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">ManageMate</h3>
                <p className="text-base sm:text-lg text-gray-600 font-medium">
                  "Tenant management in one place."
                </p>
                <div className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-2">
                  Most Popular
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-sm">Complete tenant management</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-sm">Automated rent collection</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-sm">Repair request integration</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-700">
                  <CheckCircle className="h-5 w-5 text-blue-600" />
                  <span className="text-sm">Financial reporting & audit</span>
                </div>
              </div>
              
              <button 
                onClick={() => toggleProductDetails('managemate')}
                className="w-full mt-6 bg-blue-600 text-white py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-semibold"
              >
                Learn More
              </button>
              
              {expandedProduct === 'managemate' && (
                <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h4 className="font-semibold text-gray-900 mb-3">What ManageMate Can Do For You:</h4>
                  <div className="space-y-3 text-sm">
                    <div>
                      <h5 className="font-medium text-blue-800">Standard Package ($5/user):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Complete tenant profile management</li>
                        <li>Automated rent collection & tracking</li>
                        <li>Lease agreement management</li>
                        <li>Payment reminders & notifications</li>
                        <li>Basic reporting dashboard</li>
                        <li>Tenant communication portal</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-blue-800">Standard + Audit ($7.99/user):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Everything in Standard, plus:</li>
                        <li>Comprehensive financial auditing</li>
                        <li>Advanced reporting & analytics</li>
                        <li>Compliance tracking</li>
                        <li>Historical financial data</li>
                        <li>Tax preparation assistance</li>
                        <li>Multi-property management</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-medium text-blue-800">Full Suite ($12.99/user):</h5>
                      <ul className="list-disc list-inside text-gray-700 ml-2">
                        <li>Everything in Standard + Audit, plus:</li>
                        <li>Integrated RepairMate functionality</li>
                        <li>Maintenance request management</li>
                        <li>Contractor coordination</li>
                        <li>Work order tracking</li>
                        <li>Property maintenance scheduling</li>
                        <li>Complete property lifecycle management</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose MateLabs */}
      <section id="why-choose" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-white via-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-4">
              Why Choose MateLabs?
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              We've designed our platform with simplicity, security, and scalability in mind.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="text-center bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Zap className="h-16 w-16 text-yellow-600 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                One Platform
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Everything you need for homes & businesses in a single, unified platform.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <DollarSign className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                Simple Pricing
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Transparent pricing with no hidden costs. Pay only for what you use.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Package className="h-16 w-16 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                Scalable Add-ons
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Start small and add features as your business grows and evolves.
              </p>
            </div>

            <div className="text-center bg-white rounded-xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
              <Cloud className="h-16 w-16 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-3">
                Always Available
              </h3>
              <p className="text-sm sm:text-base text-gray-600">
                Secure, cloud-based platform accessible 24/7 from anywhere.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6 px-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto px-4">
              Contact us today for a free demo and see how MateLabs can transform your business management.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto">
            <a 
              href="mailto:matelabs@gmail.com"
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105 sm:col-span-2 lg:col-span-1"
            >
              <Mail className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Email Us</h3>
              <p className="text-sm sm:text-base text-gray-300 break-all">matelabs@gmail.com</p>
            </a>

            <a 
              href="https://wa.me/254702067286?text=Hey,%20I%20would%20like%20to%20book%20a%20demo%20to%20see%20how%20your%20system%20can%20help%20my%20business"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 text-center hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
            >
              <MessageCircle className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">WhatsApp</h3>
              <p className="text-sm sm:text-base text-gray-300">Chat with us</p>
            </a>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 text-center sm:col-span-2 lg:col-span-1">
              <MapPin className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-base sm:text-lg font-semibold text-white mb-2">Address</h3>
              <p className="text-sm sm:text-base text-gray-300">Coming soon</p>
            </div>
          </div>

          <div className="text-center mt-8 sm:mt-12">
            <button 
              onClick={openWhatsAppDemo}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 sm:px-12 py-3 sm:py-4 rounded-xl text-base sm:text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl w-full sm:w-auto"
            >
              Book Your FREE DEMO Now
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-2 text-gray-400 text-sm sm:text-base">
            <Monitor className="h-6 w-6" />
            <span>&copy; 2025 MateLabs. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;