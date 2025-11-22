import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { WhatsAppButton } from '@/components/WhatsAppButton';
import { Dialog, DialogContent } from '@/components/ui/dialog';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PortfolioPage = () => {
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchCategories();
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedCategory !== 'all') {
      fetchProjects(selectedCategory);
    } else {
      fetchProjects();
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/portfolio/categories`);
      setCategories(['all', ...response.data.categories]);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const fetchProjects = async (category = null) => {
    try {
      const url = category ? `${API}/portfolio?category=${category}` : `${API}/portfolio`;
      const response = await axios.get(url);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white" data-testid="portfolio-page">
      <Navbar />

      {/* Hero Section */}
      <section className="hero-gradient py-20" data-testid="portfolio-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6" data-testid="portfolio-heading">
            Our <span className="text-gradient-red">Portfolio</span>
          </h1>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our successful advertising campaigns and creative executions
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white sticky top-20 z-50 border-b" data-testid="portfolio-filter-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                data-testid={`filter-btn-${category}`}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20" data-testid="portfolio-grid-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="portfolio-item"
                  onClick={() => openModal(project)}
                  data-testid={`portfolio-item-${index}`}
                >
                  <img
                    src={project.images[0]}
                    alt={project.name}
                    className="w-full h-80 object-cover rounded-xl"
                    data-testid={`portfolio-image-${index}`}
                  />
                  <div className="portfolio-overlay">
                    <div className="text-white">
                      <h3 className="text-xl font-bold mb-2">{project.name}</h3>
                      <p className="text-sm opacity-90">{project.category}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20" data-testid="no-projects-message">
              <p className="text-gray-600 text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Project Detail Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid="portfolio-detail-modal">
          {selectedProject && (
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2" data-testid="modal-project-name">{selectedProject.name}</h2>
              <p className="text-red-600 font-medium mb-4" data-testid="modal-project-category">{selectedProject.category}</p>
              <p className="text-gray-700 mb-6" data-testid="modal-project-description">{selectedProject.description}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {selectedProject.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`${selectedProject.name} ${index + 1}`}
                    className="w-full h-64 object-cover rounded-lg"
                    data-testid={`modal-image-${index}`}
                  />
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default PortfolioPage;
