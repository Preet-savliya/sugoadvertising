import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Target, Eye, Users, Award } from 'lucide-react';

const AboutPage = () => {
  const team = [
    {
      name: 'Rahul Mehta',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop',
    },
    {
      name: 'Sneha Reddy',
      role: 'Creative Director',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop',
    },
    {
      name: 'Vikram Singh',
      role: 'Operations Head',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop',
    },
    {
      name: 'Anita Desai',
      role: 'Client Relations Manager',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    },
  ];

  const values = [
    {
      icon: <Target size={32} />,
      title: 'Result-Oriented',
      description: 'We focus on delivering measurable results that drive business growth',
    },
    {
      icon: <Eye size={32} />,
      title: 'Transparency',
      description: 'Clear communication and honest reporting at every stage',
    },
    {
      icon: <Users size={32} />,
      title: 'Client-Centric',
      description: 'Your success is our success. We prioritize your business goals',
    },
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'Committed to delivering the highest quality advertising solutions',
    },
  ];

  return (
    <div className="min-h-screen bg-white" data-testid="about-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient py-20" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6" data-testid="about-heading">
            About <span className="text-gradient-red">Sugo Advertising</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Your trusted partner in offline advertising since 2009
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20" data-testid="company-story-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
                alt="Team meeting"
                className="rounded-xl shadow-2xl"
                data-testid="about-image"
              />
            </div>
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6" data-testid="our-story-heading">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Founded in 2009, Sugo Advertising has grown from a small startup to one of India's leading 
                  offline advertising agencies. Our journey began with a simple mission: to make quality advertising 
                  accessible to businesses of all sizes.
                </p>
                <p>
                  Over the years, we've executed thousands of successful campaigns across major cities, helping 
                  brands achieve unprecedented visibility and market reach. Our expertise spans across multiple 
                  advertising mediums, from traditional billboards to innovative mobile advertising solutions.
                </p>
                <p>
                  Today, we're proud to serve over 500+ clients, ranging from startups to established enterprises, 
                  delivering campaigns that not only capture attention but drive real business results.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50" data-testid="mission-vision-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="glass-card p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid="mission-heading">
                <span className="text-red-600">Our Mission</span>
              </h3>
              <p className="text-gray-700">
                To empower businesses with innovative offline advertising solutions that maximize brand visibility, 
                drive customer engagement, and deliver measurable ROI. We strive to be the bridge between brands 
                and their target audiences through strategic and creative advertising campaigns.
              </p>
            </div>
            <div className="glass-card p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-4" data-testid="vision-heading">
                <span className="text-red-600">Our Vision</span>
              </h3>
              <p className="text-gray-700">
                To be India's most trusted and innovative offline advertising agency, recognized for our commitment 
                to excellence, creativity, and client success. We envision a future where every business, regardless 
                of size, has access to world-class advertising solutions that drive growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" data-testid="values-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" data-testid="values-heading">
              Our <span className="text-red-600">Values</span>
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center" data-testid={`value-${index}`}>
                <div className="text-red-600 flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-sm text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50" data-testid="team-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4" data-testid="team-heading">
              Meet Our <span className="text-red-600">Team</span>
            </h2>
            <p className="text-base text-gray-600 max-w-2xl mx-auto">
              The talented people behind our success
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center" data-testid={`team-member-${index}`}>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-40 h-40 rounded-full mx-auto mb-4 object-cover shadow-lg"
                  data-testid={`team-image-${index}`}
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-red-600 font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default AboutPage;
