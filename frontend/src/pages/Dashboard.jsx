import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import LeadModal from '../components/LeadModal';
import api from '../api/axios';

const Dashboard = () => {
  const { admin, logout } = useAuth();
  const navigate = useNavigate();
  const [leads, setLeads] = useState([]);
  const [analytics, setAnalytics] = useState({ total: 0, new: 0, contacted: 0, converted: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchLeads = useCallback(async () => {
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (sourceFilter) params.source = sourceFilter;
      const res = await api.get('/leads', { params });
      setLeads(res.data);
    } catch (err) {
      console.error('Error fetching leads:', err);
    }
  }, [search, statusFilter, sourceFilter]);

  const fetchAnalytics = useCallback(async () => {
    try {
      const res = await api.get('/leads/analytics');
      setAnalytics(res.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  useEffect(() => {
    setLoading(false);
  }, []);

  // Debounce search
  const [searchTimeout, setSearchTimeout] = useState(null);
  const handleSearchChange = (e) => {
    const value = e.target.value;
    if (searchTimeout) clearTimeout(searchTimeout);
    setSearchTimeout(setTimeout(() => {
      setSearch(value);
    }, 500));
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    try {
      await api.delete(`/leads/${id}`);
      fetchLeads();
      fetchAnalytics();
    } catch (err) {
      console.error('Error deleting lead:', err);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.patch(`/leads/${id}/status`, { status });
      fetchLeads();
      fetchAnalytics();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleAddNote = async (id, text) => {
    try {
      await api.post(`/leads/${id}/notes`, { text });
      // Refresh the selected lead data if modal is open
      const res = await api.get(`/leads/${id}`);
      setSelectedLead(res.data);
      fetchLeads();
    } catch (err) {
      console.error('Error adding note:', err);
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'new': return 'badge-new';
      case 'contacted': return 'badge-contacted';
      case 'converted': return 'badge-converted';
      default: return '';
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-left">
          <h1>Mini CRM</h1>
          <span className="header-subtitle">Client Lead Management</span>
        </div>
        <div className="header-right">
          <span className="admin-name">Welcome, {admin?.name}</span>
          <button className="btn btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="dashboard-main">
        {/* Stat Cards */}
        <div className="stats-row">
          <div className="stat-card stat-total">
            <div className="stat-number">{analytics.total}</div>
            <div className="stat-label">Total Leads</div>
          </div>
          <div className="stat-card stat-new">
            <div className="stat-number">{analytics.new}</div>
            <div className="stat-label">New</div>
          </div>
          <div className="stat-card stat-contacted">
            <div className="stat-number">{analytics.contacted}</div>
            <div className="stat-label">Contacted</div>
          </div>
          <div className="stat-card stat-converted">
            <div className="stat-number">{analytics.converted}</div>
            <div className="stat-label">Converted</div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="filters-row">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search by name or email..."
              onChange={handleSearchChange}
            />
            <span className="search-icon">&#128269;</span>
          </div>
          <div className="filter-group">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="converted">Converted</option>
            </select>
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
            >
              <option value="">All Sources</option>
              <option value="Website">Website</option>
              <option value="Referral">Referral</option>
              <option value="Social Media">Social Media</option>
              <option value="Advertisement">Advertisement</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Leads Table */}
        <div className="table-container">
          {leads.length === 0 ? (
            <div className="no-data">No leads found</div>
          ) : (
            <table className="leads-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Source</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead._id}>
                    <td>{lead.name}</td>
                    <td>{lead.email}</td>
                    <td>{lead.source}</td>
                    <td>
                      <span className={`badge ${getStatusBadgeClass(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td>{formatDate(lead.createdAt)}</td>
                    <td className="actions-cell">
                      <button
                        className="btn btn-sm btn-view"
                        onClick={() => setSelectedLead(lead)}
                      >
                        View
                      </button>
                      <button
                        className="btn btn-sm btn-delete"
                        onClick={() => handleDelete(lead._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>

      {/* Lead Detail Modal */}
      {selectedLead && (
        <LeadModal
          lead={selectedLead}
          onClose={() => setSelectedLead(null)}
          onStatusChange={handleStatusChange}
          onAddNote={handleAddNote}
        />
      )}
    </div>
  );
};

export default Dashboard;