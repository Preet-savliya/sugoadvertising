import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { Users, MessageSquare, Briefcase, FolderKanban, TrendingUp } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    total_quotes: 0,
    total_contacts: 0,
    total_services: 0,
    total_projects: 0,
    new_quotes: 0,
  });

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.get(`${API}/admin/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const statCards = [
    {
      icon: <Users size={32} />,
      label: 'Total Leads',
      value: stats.total_quotes,
      color: 'bg-blue-500',
      testId: 'stat-total-leads',
    },
    {
      icon: <TrendingUp size={32} />,
      label: 'New Leads',
      value: stats.new_quotes,
      color: 'bg-green-500',
      testId: 'stat-new-leads',
    },
    {
      icon: <MessageSquare size={32} />,
      label: 'Contact Messages',
      value: stats.total_contacts,
      color: 'bg-purple-500',
      testId: 'stat-contacts',
    },
    {
      icon: <Briefcase size={32} />,
      label: 'Services',
      value: stats.total_services,
      color: 'bg-red-500',
      testId: 'stat-services',
    },
    {
      icon: <FolderKanban size={32} />,
      label: 'Portfolio Projects',
      value: stats.total_projects,
      color: 'bg-yellow-500',
      testId: 'stat-projects',
    },
  ];

  return (
    <AdminLayout>
      <div data-testid="admin-dashboard-page">
        <h1 className="text-3xl font-bold text-gray-900 mb-8" data-testid="dashboard-heading">Dashboard Overview</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-8">
          {statCards.map((card, index) => (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm" data-testid={card.testId}>
              <div className={`${card.color} w-12 h-12 rounded-lg flex items-center justify-center text-white mb-4`}>
                {card.icon}
              </div>
              <div className="text-3xl font-bold text-gray-900 mb-1">{card.value}</div>
              <div className="text-sm text-gray-600">{card.label}</div>
            </div>
          ))}
        </div>

        {/* Welcome Message */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-2" data-testid="welcome-heading">Welcome to Sugo Advertising Admin Panel</h2>
          <p className="text-red-100">
            Manage your advertising platform, track leads, update services, and showcase your portfolio all in one place.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
