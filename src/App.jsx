import React, { useState } from 'react';
import { Menu, X, Phone, Mail, MapPin, Clock, Shield, Zap, Users, CheckCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function BedBugControlWebsite() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    service: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
    setFormData({
      name: '',
      email: '',
      phone: '',
      location: '',
      service: '',
      message: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const services = [
    {
      title: 'Boarding School Treatment',
      description: 'Specialized bed bug elimination for dormitories, ensuring safe learning environments for students.',
      icon: '🏫'
    },
    {
      title: 'Hotel & Lodge Solutions',
      description: 'Discreet, effective treatment for hospitality businesses to protect your reputation and guests.',
      icon: '🏨'
    },
    {
      title: 'Residential Treatment',
      description: 'Complete home bed bug elimination using safe, family-friendly methods.',
      icon: '🏠'
    },
    {
      title: 'Heat Treatment',
      description: 'Chemical-free heat chambers that kill bed bugs at all life stages instantly.',
      icon: '🔥'
    },
    {
      title: 'Steam Cleaning',
      description: 'Professional-grade steam treatment for mattresses, furniture, and hard-to-reach areas.',
      icon: '💨'
    },
    {
      title: 'Prevention Programs',
      description: 'Ongoing monitoring and prevention services to keep your property bed bug-free.',
      icon: '🛡️'
    }
  ];

  const faqs = [
    {
      question: 'How do I know if I have bed bugs?',
      answer: 'Common signs include small red bites on your body (often in lines), tiny dark spots on bedding (fecal matter), blood stains on sheets, and a musty odor. You may also see the bugs themselves, which are small, flat, reddish-brown insects about the size of an apple seed.'
    },
    {
      question: 'Are your treatments safe for children and pets?',
      answer: 'Yes! We prioritize safety by using heat treatment and steam methods that are completely chemical-free. When chemical treatment is necessary, we use EPA-approved products and provide clear instructions for safe re-entry.'
    },
    {
      question: 'How long does treatment take?',
      answer: 'Treatment time varies by severity and method. Heat treatment typically takes 6-8 hours for a standard room. Steam treatment takes 2-4 hours. Multiple visits may be needed for severe infestations, usually spaced 2-3 weeks apart.'
    },
    {
      question: 'What is the cost of bed bug treatment?',
      answer: 'Costs vary based on property size, infestation severity, and treatment method. We offer free inspections and quotes. Boarding schools and bulk treatments receive special pricing. Contact us for a customized estimate.'
    },
    {
      question: 'Do you offer guarantees?',
      answer: 'Yes! We provide a 90-day warranty on our treatments. If bed bugs return within this period and you\'ve followed our prevention guidelines, we will retreat at no additional cost.'
    },
    {
      question: 'How can I prevent bed bugs from coming back?',
      answer: 'Use mattress encasements, inspect luggage after travel, regularly vacuum and clean, reduce clutter, and consider our ongoing monitoring program. We provide detailed prevention guidance after treatment.'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-md fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Shield className="h-8 w-8 text-red-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">BugShield Rwanda</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-red-600">Home</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-red-600">Services</button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-red-600">About</button>
              <button onClick={() => scrollToSection('faq')} className="text-gray-700 hover:text-red-600">FAQ</button>
              <button onClick={() => scrollToSection('contact')} className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700">Contact Us</button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <button onClick={() => scrollToSection('home')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100">Home</button>
              <button onClick={() => scrollToSection('services')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100">Services</button>
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100">About</button>
              <button onClick={() => scrollToSection('faq')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100">FAQ</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 text-gray-700 hover:bg-gray-100">Contact Us</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 bg-gradient-to-br from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Rwanda's Leading Bed Bug Control Experts
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Professional, safe, and effective bed bug elimination for boarding schools, hotels, and homes across Rwanda.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={() => scrollToSection('contact')} className="bg-red-600 text-white px-8 py-3 rounded-lg hover:bg-red-700 font-semibold">
                  Get Free Inspection
                </button>
                <button onClick={() => scrollToSection('services')} className="border-2 border-red-600 text-red-600 px-8 py-3 rounded-lg hover:bg-red-50 font-semibold">
                  Our Services
                </button>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Chemical-Free Options</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>90-Day Guarantee</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Why Choose Us?</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Zap className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Fast Response</h4>
                    <p className="text-gray-600 text-sm">Same-day inspection available across Kigali and major cities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Shield className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Safe & Effective</h4>
                    <p className="text-gray-600 text-sm">Advanced heat and steam technology with proven results</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Users className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Expert Team</h4>
                    <p className="text-gray-600 text-sm">Certified technicians with specialized training</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive bed bug solutions tailored to your specific needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white border-2 border-gray-100 rounded-xl p-6 hover:border-red-600 hover:shadow-lg transition-all">
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Protecting Rwanda's Communities Since 2025
              </h2>
              <p className="text-gray-600 mb-6">
                BugShield Rwanda was founded to address the growing bed bug problem in boarding schools, hotels, and homes across Rwanda. We combine international best practices with local expertise to deliver effective, affordable solutions.
              </p>
              <p className="text-gray-600 mb-6">
                Our team of certified technicians uses the latest technology, including portable heat chambers and industrial steam cleaners, to eliminate bed bugs at all life stages without harmful chemicals.
              </p>
              <div className="grid grid-cols-2 gap-6 mt-8">
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">500+</div>
                  <div className="text-sm text-gray-600">Successful Treatments</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">98%</div>
                  <div className="text-sm text-gray-600">Customer Satisfaction</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">50+</div>
                  <div className="text-sm text-gray-600">Schools Served</div>
                </div>
                <div className="text-center p-4 bg-white rounded-lg shadow">
                  <div className="text-3xl font-bold text-red-600 mb-2">24/7</div>
                  <div className="text-sm text-gray-600">Support Available</div>
                </div>
              </div>
            </div>
            <div className="bg-red-600 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Our Technology</h3>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-lg mb-2">🔥 Heat Treatment Chambers</h4>
                  <p className="text-red-100">Portable units that heat items to 60°C+, killing all bed bugs and eggs without chemicals. Perfect for luggage, mattresses, and furniture.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">💨 Professional Steam Cleaners</h4>
                  <p className="text-red-100">High-temperature steam (160-180°F) penetrates deep into mattresses, baseboards, and crevices for thorough elimination.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">🔍 Detection & Monitoring</h4>
                  <p className="text-red-100">Advanced interceptors and monitoring tools to detect infestations early and verify treatment success.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Everything you need to know about bed bug treatment</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-gray-100 rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                  {expandedFaq === index ? (
                    <ChevronUp className="h-5 w-5 text-red-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === index && (
                  <div className="px-6 pb-6 text-gray-600">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Contact us today for a free inspection and quote. We serve all districts of Kigali and major cities across Rwanda.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Phone className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                    <p className="text-gray-600">+250 787 292 829</p>
                    <p className="text-gray-600">+250 795 436 462</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Mail className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                    <p className="text-gray-600">info@bugshieldrwanda.com</p>
                    <p className="text-gray-600">support@bugshieldrwanda.com</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <MapPin className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Location</h3>
                    <p className="text-gray-600">Kigali, Rwanda</p>
                    <p className="text-gray-600">Serving all districts</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday - Saturday: 7:00 AM - 7:00 PM</p>
                    <p className="text-gray-600">Sunday: 8:00 AM - 5:00 PM</p>
                    <p className="text-sm text-red-600 mt-2">Emergency services available 24/7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Request Free Inspection</h3>
              
              {formSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-semibold">Thank you! We'll contact you within 24 hours.</p>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    placeholder="+250 7XX XXX XXX"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    placeholder="Kigali, Gasabo District"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed *</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                  >
                    <option value="">Select a service</option>
                    <option value="boarding-school">Boarding School Treatment</option>
                    <option value="hotel">Hotel & Lodge Solutions</option>
                    <option value="residential">Residential Treatment</option>
                    <option value="heat-treatment">Heat Treatment</option>
                    <option value="steam-cleaning">Steam Cleaning</option>
                    <option value="prevention">Prevention Programs</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                    placeholder="Tell us about your bed bug problem..."
                  ></textarea>
                </div>
                
                <button
                  onClick={handleSubmit}
                  className="w-full bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold transition-colors"
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <Shield className="h-8 w-8 text-red-600" />
                <span className="ml-2 text-xl font-bold">BugShield Rwanda</span>
              </div>
              <p className="text-gray-400 text-sm">
                Rwanda's trusted bed bug control experts. Safe, effective, guaranteed.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><button onClick={() => scrollToSection('home')} className="hover:text-white">Home</button></li>
                <li><button onClick={() => scrollToSection('services')} className="hover:text-white">Services</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white">About Us</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white">Contact</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Boarding Schools</li>
                <li>Hotels & Lodges</li>
                <li>Residential</li>
                <li>Heat Treatment</li>
                <li>Steam Cleaning</li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>+250 787292829</li>
                <li>info@bugshieldrwanda.com</li>
                <li>Kigali, Rwanda</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
            <p>&copy; 2024 BugShield Rwanda. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}