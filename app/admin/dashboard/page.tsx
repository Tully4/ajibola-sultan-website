'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input, Select, Textarea } from '@/components/ui/Input';
import { StatusBadge } from '@/components/ui/Badge';
import { formatDate, STATUS_LABELS } from '@/lib/utils';
import type { Application, ApplicationStatus } from '@/types';
import {
  Search, LogOut, Download, Trash2, ExternalLink,
  ChevronDown, X, RefreshCw, FileText
} from 'lucide-react';

interface ApplicationModalProps {
  app: Application;
  onClose: () => void;
  onUpdate: (id: string, status: ApplicationStatus, notes: string) => void;
  onDelete: (id: string) => void;
}

function ApplicationModal({ app, onClose, onUpdate, onDelete }: ApplicationModalProps) {
  const [status, setStatus] = useState<ApplicationStatus>(app.status);
  const [notes, setNotes] = useState(app.notes || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onUpdate(app.id, status, notes);
    setSaving(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-[#e2e8f0] flex items-center justify-between">
          <div>
            <p className="font-mono text-sm text-[#64748b]">{app.application_id}</p>
            <h3 className="font-semibold text-[#0f172a]">{app.service_title}</h3>
          </div>
          <button onClick={onClose} className="text-[#64748b] hover:text-[#0f172a] p-1">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Applicant info */}
          <div className="grid grid-cols-2 gap-4">
            {[
              ['Name', app.full_name],
              ['Email', app.email],
              ['Phone', app.phone],
              ['Submitted', formatDate(app.created_at)],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-xs text-[#64748b] mb-0.5">{label}</p>
                <p className="text-sm font-medium text-[#0f172a]">{value}</p>
              </div>
            ))}
          </div>

          {/* Form data */}
          {Object.keys(app.form_data || {}).length > 0 && (
            <div>
              <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-3">Application Data</p>
              <div className="bg-[#f8fafc] rounded-xl p-4 grid grid-cols-2 gap-3">
                {Object.entries(app.form_data).map(([key, value]) => (
                  <div key={key}>
                    <p className="text-xs text-[#64748b] capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-[#0f172a]">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Documents */}
          {app.documents && app.documents.length > 0 && (
            <div>
              <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-3">Documents</p>
              <div className="space-y-2">
                {app.documents.map((url, i) => (
                  <a
                    key={i}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-[#2563EB] hover:underline"
                  >
                    <FileText size={14} />
                    Document {i + 1}
                    <ExternalLink size={12} />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Status update */}
          <div>
            <p className="text-xs font-medium text-[#64748b] uppercase tracking-wide mb-3">Update Status</p>
            <Select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value as ApplicationStatus)}
              options={Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))}
            />
          </div>

          <Textarea
            label="Notes (visible to applicant)"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add notes for the applicant..."
          />

          <div className="flex gap-3">
            <Button onClick={handleSave} loading={saving} className="flex-1">
              Save Changes
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirm('Delete this application permanently?')) {
                  onDelete(app.id);
                  onClose();
                }
              }}
            >
              <Trash2 size={16} />
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selected, setSelected] = useState<Application | null>(null);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/applications');
      if (res.status === 401) { router.push('/admin'); return; }
      const data = await res.json();
      setApplications(data.applications || []);
    } catch {
      // handle silently
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => { fetchApplications(); }, [fetchApplications]);

  const handleUpdate = async (id: string, status: ApplicationStatus, notes: string) => {
    await fetch('/api/admin/applications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status, notes }),
    });
    fetchApplications();
  };

  const handleDelete = async (id: string) => {
    await fetch('/api/admin/applications', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchApplications();
  };

  const handleExport = () => {
    const headers = ['Application ID', 'Service', 'Name', 'Email', 'Phone', 'Status', 'Submitted'];
    const rows = filtered.map((a) => [
      a.application_id,
      a.service_title,
      a.full_name,
      a.email,
      a.phone,
      a.status,
      formatDate(a.created_at),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `applications-${Date.now()}.csv`;
    a.click();
  };

  const handleLogout = async () => {
    await fetch('/api/admin/login', { method: 'DELETE' });
    router.push('/admin');
  };

  const filtered = applications.filter((a) => {
    const matchSearch =
      !search ||
      a.full_name.toLowerCase().includes(search.toLowerCase()) ||
      a.application_id.toLowerCase().includes(search.toLowerCase()) ||
      a.service_title.toLowerCase().includes(search.toLowerCase()) ||
      a.email.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const stats = {
    total: applications.length,
    pending: applications.filter((a) => a.status === 'pending').length,
    processing: applications.filter((a) => a.status === 'processing').length,
    completed: applications.filter((a) => a.status === 'completed').length,
  };

  return (
    <div className="min-h-screen bg-[#f8fafc]">
      {/* Header */}
      <header className="bg-white border-b border-[#e2e8f0] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="9" width="14" height="5" rx="1.5" fill="white" />
                <rect x="3" y="6" width="10" height="4" rx="1" fill="white" opacity="0.7" />
                <circle cx="4" cy="13" r="1.5" fill="#2563EB" />
                <circle cx="12" cy="13" r="1.5" fill="#2563EB" />
              </svg>
            </div>
            <span className="font-semibold text-[#0f172a] text-sm">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={fetchApplications}>
              <RefreshCw size={14} />
            </Button>
            <Button variant="secondary" size="sm" onClick={handleLogout}>
              <LogOut size={14} className="mr-1.5" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'text-[#0f172a]' },
            { label: 'Pending', value: stats.pending, color: 'text-yellow-600' },
            { label: 'Processing', value: stats.processing, color: 'text-blue-600' },
            { label: 'Completed', value: stats.completed, color: 'text-green-600' },
          ].map(({ label, value, color }) => (
            <div key={label} className="bg-white border border-[#e2e8f0] rounded-xl p-4">
              <p className="text-xs text-[#64748b] mb-1">{label}</p>
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748b]" />
            <input
              placeholder="Search by name, ID, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-[#e2e8f0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2.5 text-sm bg-white border border-[#e2e8f0] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
          >
            <option value="all">All Status</option>
            {Object.entries(STATUS_LABELS).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
          <Button variant="secondary" size="md" onClick={handleExport}>
            <Download size={14} className="mr-1.5" /> Export CSV
          </Button>
        </div>

        {/* Table */}
        <div className="bg-white border border-[#e2e8f0] rounded-2xl overflow-hidden">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin w-8 h-8 border-2 border-[#2563EB] border-t-transparent rounded-full" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#64748b]">No applications found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e2e8f0]">
                    {['Application ID', 'Service', 'Applicant', 'Status', 'Submitted', ''].map((h) => (
                      <th key={h} className="text-left text-xs font-medium text-[#64748b] uppercase tracking-wide px-5 py-3.5">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((app) => (
                    <tr
                      key={app.id}
                      className="border-b border-[#e2e8f0] last:border-0 hover:bg-[#f8fafc] transition-colors"
                    >
                      <td className="px-5 py-4">
                        <p className="font-mono text-xs font-medium text-[#0f172a]">{app.application_id}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-[#0f172a] max-w-[200px] truncate">{app.service_title}</p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-[#0f172a]">{app.full_name}</p>
                        <p className="text-xs text-[#64748b]">{app.email}</p>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={app.status} />
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm text-[#64748b]">{formatDate(app.created_at)}</p>
                      </td>
                      <td className="px-5 py-4">
                        <Button variant="ghost" size="sm" onClick={() => setSelected(app)}>
                          Open
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>

      {selected && (
        <ApplicationModal
          app={selected}
          onClose={() => setSelected(null)}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
