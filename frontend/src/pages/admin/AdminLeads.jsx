import React, { useEffect, useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminLeads = () => {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const token = localStorage.getItem('admin_token');
      const response = await axios.get(`${API}/admin/quotes`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
      toast.error('Failed to fetch leads');
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('admin_token');
      await axios.patch(
        `${API}/admin/quotes/${id}`,
        { status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Lead status updated');
      fetchLeads();
    } catch (error) {
      console.error('Error updating status:', error);
      toast.error('Failed to update status');
    }
  };

  const deleteLead = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;

    try {
      const token = localStorage.getItem('admin_token');
      await axios.delete(`${API}/admin/quotes/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Lead deleted successfully');
      fetchLeads();
    } catch (error) {
      console.error('Error deleting lead:', error);
      toast.error('Failed to delete lead');
    }
  };

  const filteredLeads = filter === 'all' ? leads : leads.filter((lead) => lead.status === filter);

  const getStatusBadge = (status) => {
    const badges = {
      new: { bg: 'bg-blue-100', text: 'text-blue-800', icon: <Clock size={14} /> },
      contacted: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: <CheckCircle size={14} /> },
      closed: { bg: 'bg-green-100', text: 'text-green-800', icon: <CheckCircle size={14} /> },
    };
    const badge = badges[status] || badges.new;
    return (
      <span className={`${badge.bg} ${badge.text} px-3 py-1 rounded-full text-xs font-medium inline-flex items-center gap-1`}>
        {badge.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  return (
    <AdminLayout>
      <div data-testid="admin-leads-page">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900" data-testid="leads-heading">Lead Management</h1>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              data-testid="filter-all"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All ({leads.length})
            </button>
            <button
              onClick={() => setFilter('new')}
              data-testid="filter-new"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'new' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              New
            </button>
            <button
              onClick={() => setFilter('contacted')}
              data-testid="filter-contacted"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'contacted' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Contacted
            </button>
            <button
              onClick={() => setFilter('closed')}
              data-testid="filter-closed"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'closed' ? 'bg-red-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Closed
            </button>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="leads-table">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Name</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Phone</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Business</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Service</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Budget</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">City</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLeads.length > 0 ? (
                  filteredLeads.map((lead, index) => (
                    <tr key={lead.id} className="hover:bg-gray-50 transition-colors" data-testid={`lead-row-${index}`}>
                      <td className="px-6 py-4 text-sm text-gray-900">{lead.name}</td>
                      <td className="px-6 py-4 text-sm text-gray-900">{lead.phone}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.business_type}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.service_needed}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.budget}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{lead.city}</td>
                      <td className="px-6 py-4">{getStatusBadge(lead.status)}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {lead.status === 'new' && (
                            <button
                              onClick={() => updateStatus(lead.id, 'contacted')}
                              data-testid={`mark-contacted-${index}`}
                              className="text-yellow-600 hover:text-yellow-700"
                              title="Mark as Contacted"
                            >
                              <CheckCircle size={18} />
                            </button>
                          )}
                          {lead.status === 'contacted' && (
                            <button
                              onClick={() => updateStatus(lead.id, 'closed')}
                              data-testid={`mark-closed-${index}`}
                              className="text-green-600 hover:text-green-700"
                              title="Mark as Closed"
                            >
                              <CheckCircle size={18} />
                            </button>
                          )}
                          <button
                            onClick={() => deleteLead(lead.id)}
                            data-testid={`delete-lead-${index}`}
                            className="text-red-600 hover:text-red-700"
                            title="Delete"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="8" className="px-6 py-12 text-center text-gray-500" data-testid="no-leads-message">
                      No leads found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminLeads;
