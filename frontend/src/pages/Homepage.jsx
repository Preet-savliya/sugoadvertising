import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { ArrowRight, CheckCircle2, TrendingUp, Users, Award, Target } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Homepage = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${API}/services`);
      setServices(response.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const stats = [
    { icon: <Users size={32} />, number: '500+', label: 'Happy Clients' },
    { icon: <Target size={32} />, number: '1000+', label: 'Campaigns Delivered' },
    { icon: <Award size={32} />, number: '15+', label: 'Years Experience' },
    { icon: <TrendingUp size={32} />, number: '95%', label: 'Success Rate' },
  ];

  const whyChooseUs = [
    'Extensive network across major cities',
    'Cost-effective advertising solutions',
    'Expert team with industry experience',
    'End-to-end campaign management',
    'Real-time campaign monitoring',
    'Creative design support included',
  ];

  const testimonials = [
    {
      name: 'Rajesh Kumar',
      company: 'TechStart Solutions',
      text: 'Sugo Advertising helped us reach our target audience effectively. Our brand visibility increased by 200% in just 3 months!',
      rating: 5,
    },
    {
      name: 'Priya Sharma',
      company: 'Fashion Hub',
      text: 'Professional service and excellent results. The auto rickshaw campaign was a game-changer for our business.',
      rating: 5,
    },
    {
      name: 'Amit Patel',
      company: 'Food Express',
      text: 'Best advertising agency we\'ve worked with. They understand local markets and deliver exceptional campaigns.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-white" data-testid="homepage">
      <Navbar />
      
      {/* Hero Section */}
      <section className="hero-gradient py-20 lg:py-32" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6" data-testid="hero-heading">
              Make Your Brand
              <span className="text-gradient-red"> Visible Everywhere</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-3xl mx-auto" data-testid="hero-subtext">
              Leading offline advertising agency specializing in hoardings, bus branding, auto rickshaw ads, 
              and innovative outdoor marketing solutions that drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/quote" className="btn-primary" data-testid="hero-get-quote-btn">
                Get Free Quote
                <ArrowRight className="inline-block ml-2" size={20} />
              </Link>
              <Link to="/services" className="btn-secondary" data-testid="hero-view-services-btn">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50" data-testid="stats-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="text-red-600 flex justify-center mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" data-testid="services-heading">
              Our <span className="text-red-600">Services</span>
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Comprehensive offline advertising solutions tailored to your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="glass-card service-card p-6 rounded-xl"
                data-testid={`service-card-${index}`}
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                <Link
                  to="/services"
                  className="text-red-600 font-medium hover:text-red-700 inline-flex items-center text-sm"
                  data-testid={`service-learn-more-${index}`}
                >
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/services" className="btn-primary" data-testid="view-all-services-btn">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50" data-testid="why-choose-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6" data-testid="why-choose-heading">
                Why Choose <span className="text-red-600">Sugo Advertising?</span>
              </h2>
              <p className="text-base text-gray-600 mb-6">
                We bring years of expertise in offline marketing, helping businesses of all sizes reach their target audience effectively.
              </p>
              <ul className="space-y-4">
                {whyChooseUs.map((item, index) => (
                  <li key={index} className="flex items-start" data-testid={`why-choose-item-${index}`}>
                    <CheckCircle2 className="text-red-600 mr-3 flex-shrink-0 mt-1" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="animate-slide-in-right">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
                alt="Team collaboration"
                className="rounded-xl shadow-2xl"
                data-testid="why-choose-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4" data-testid="testimonials-heading">
              What Our <span className="text-red-600">Clients Say</span>
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="glass-card p-6 rounded-xl"
                data-testid={`testimonial-${index}`}
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-red-600 text-xl">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4 text-sm">"{testimonial.text}"</p>
                <div>
                  <div className="font-semibold text-gray-900">{testimonial.name}</div>
                  <div className="text-sm text-gray-600">{testimonial.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6" data-testid="cta-heading">
            Ready to Boost Your Brand Visibility?
          </h2>
          <p className="text-lg text-red-100 mb-8 max-w-2xl mx-auto">
            Get a free consultation and discover how we can help your business grow through strategic offline advertising.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/quote"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center justify-center"
              data-testid="cta-get-quote-btn"
            >
              Get Free Quote
              <ArrowRight className="ml-2" size={20} />
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors inline-flex items-center justify-center"
              data-testid="cta-contact-btn"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Homepage;
