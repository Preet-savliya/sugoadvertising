import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const QuotePage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    business_type: '',
    service_needed: '',
    budget: '',
    city: '',
  });
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${API}/services`);
      setServices(response.data);
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/quotes`, formData);
      toast.success('Quote request submitted successfully! We\'ll contact you soon.');
      setFormData({
        name: '',
        phone: '',
        business_type: '',
        service_needed: '',
        budget: '',
        city: '',
      });
    } catch (error) {
      console.error('Error submitting quote:', error);
      toast.error('Failed to submit quote. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const budgetOptions = [
    'Under ₹50,000',
    '₹50,000 - ₹1,00,000',
    '₹1,00,000 - ₹2,50,000',
    '₹2,50,000 - ₹5,00,000',
    'Above ₹5,00,000',
  ];

  return (
    <div className="min-h-screen bg-white" data-testid="quote-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient py-20" data-testid="quote-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6" data-testid="quote-heading">
            Get a Free <span className="text-gradient-red">Quote</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Tell us about your advertising needs and we'll create a customized solution for you
          </p>
        </div>
      </section>

      {/* Quote Form Section */}
      <section className="py-20" data-testid="quote-form-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Benefits Sidebar */}
            <div className="lg:col-span-1">
              <div className="glass-card p-6 rounded-xl sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4" data-testid="benefits-heading">What You Get</h3>
                <ul className="space-y-3">
                  <li className="flex items-start" data-testid="benefit-0">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">Free consultation call</span>
                  </li>
                  <li className="flex items-start" data-testid="benefit-1">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">Detailed pricing breakdown</span>
                  </li>
                  <li className="flex items-start" data-testid="benefit-2">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">Custom campaign strategy</span>
                  </li>
                  <li className="flex items-start" data-testid="benefit-3">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">Location recommendations</span>
                  </li>
                  <li className="flex items-start" data-testid="benefit-4">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">Design mockups included</span>
                  </li>
                  <li className="flex items-start" data-testid="benefit-5">
                    <CheckCircle2 className="text-red-600 mr-2 flex-shrink-0 mt-1" size={20} />
                    <span className="text-sm text-gray-700">No hidden costs</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Quote Form */}
            <div className="lg:col-span-2">
              <div className="glass-card p-8 rounded-xl">
                <h2 className="text-2xl font-bold text-gray-900 mb-6" data-testid="request-quote-heading">Request Your Quote</h2>
                <form onSubmit={handleSubmit} data-testid="quote-form">
                  <div className="space-y-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        data-testid="quote-name-input"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        data-testid="quote-phone-input"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                        placeholder="+91 98765 43210"
                      />
                    </div>

                    <div>
                      <label htmlFor="business_type" className="block text-sm font-medium text-gray-700 mb-2">
                        Business Type *
                      </label>
                      <input
                        type="text"
                        id="business_type"
                        name="business_type"
                        required
                        value={formData.business_type}
                        onChange={handleChange}
                        data-testid="quote-business-input"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                        placeholder="e.g., Restaurant, Retail Store, Tech Company"
                      />
                    </div>

                    <div>
                      <label htmlFor="service_needed" className="block text-sm font-medium text-gray-700 mb-2">
                        Service Needed *
                      </label>
                      <select
                        id="service_needed"
                        name="service_needed"
                        required
                        value={formData.service_needed}
                        onChange={handleChange}
                        data-testid="quote-service-select"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                      >
                        <option value="">Select a service</option>
                        {services.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                        Budget Range *
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        required
                        value={formData.budget}
                        onChange={handleChange}
                        data-testid="quote-budget-select"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                      >
                        <option value="">Select your budget</option>
                        {budgetOptions.map((budget, index) => (
                          <option key={index} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
                        data-testid="quote-city-input"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-600 focus:border-transparent"
                        placeholder="e.g., Mumbai, Delhi, Bangalore"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      data-testid="quote-submit-button"
                      className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? 'Submitting...' : 'Get Free Quote'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default QuotePage;
