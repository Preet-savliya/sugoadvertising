import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ServicesPage = () => {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  const openModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white" data-testid="services-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient py-20" data-testid="services-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6" data-testid="services-page-heading">
            Our <span className="text-gradient-red">Services</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Comprehensive offline advertising solutions designed to maximize your brand's reach and impact
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20" data-testid="services-grid-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="glass-card service-card p-8 rounded-xl cursor-pointer"
                onClick={() => openModal(service)}
                data-testid={`service-item-${index}`}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-6">{service.description}</p>
                <button
                  className="text-red-600 font-medium hover:text-red-700 inline-flex items-center text-sm"
                  data-testid={`view-details-btn-${index}`}
                >
                  View Details <ArrowRight size={16} className="ml-1" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50" data-testid="services-cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6" data-testid="services-cta-heading">
            Ready to Start Your Campaign?
          </h2>
          <p className="text-base text-gray-600 mb-8">
            Let's discuss your advertising needs and create a customized solution for your business
          </p>
          <Link to="/quote" className="btn-primary" data-testid="services-get-quote-btn">
            Get Free Quote
            <ArrowRight className="inline-block ml-2" size={20} />
          </Link>
        </div>
      </section>

      {/* Service Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-2xl" data-testid="service-detail-modal">
          {selectedService && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold flex items-center gap-3">
                  <span className="text-4xl">{selectedService.icon}</span>
                  {selectedService.title}
                </DialogTitle>
              </DialogHeader>
              <div className="mt-4">
                {selectedService.image && (
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    className="w-full h-64 object-cover rounded-lg mb-4"
                    data-testid="service-detail-image"
                  />
                )}
                <p className="text-gray-700 mb-6">{selectedService.description}</p>
                <Link
                  to="/quote"
                  className="btn-primary w-full block text-center"
                  data-testid="modal-get-quote-btn"
                  onClick={() => setIsModalOpen(false)}
                >
                  Get Quote for This Service
                </Link>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default ServicesPage;
