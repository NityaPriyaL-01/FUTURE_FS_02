import { useState } from 'react';

const LeadModal = ({ lead, onClose, onStatusChange, onAddNote }) => {
  const [newNote, setNewNote] = useState('');

  const handleStatusChange = (e) => {
    onStatusChange(lead._id, e.target.value);
  };

  const handleAddNote = (e) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    onAddNote(lead._id, newNote.trim());
    setNewNote('');
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Lead Details</h2>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div className="lead-details-grid">
            <div className="detail-row">
              <span className="detail-label">Name</span>
              <span className="detail-value">{lead.name}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{lead.email}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Phone</span>
              <span className="detail-value">{lead.phone || 'N/A'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Source</span>
              <span className="detail-value">{lead.source}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Created</span>
              <span className="detail-value">{formatDate(lead.createdAt)}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Status</span>
              <select
                value={lead.status}
                onChange={handleStatusChange}
                className="status-select"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="converted">Converted</option>
              </select>
            </div>
          </div>

          {lead.message && (
            <div className="lead-message">
              <h3>Message</h3>
              <p>{lead.message}</p>
            </div>
          )}

          <div className="lead-notes">
            <h3>Follow-up Notes</h3>
            {lead.notes && lead.notes.length > 0 ? (
              <div className="notes-list">
                {lead.notes.map((note, index) => (
                  <div key={index} className="note-item">
                    <p className="note-text">{note.text}</p>
                    <span className="note-date">{formatDate(note.createdAt)}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="no-notes">No notes yet</p>
            )}

            <form className="add-note-form" onSubmit={handleAddNote}>
              <textarea
                placeholder="Add a follow-up note..."
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                rows="2"
              />
              <button type="submit" className="btn btn-primary btn-sm">Add Note</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeadModal;