import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  ExternalLink,
  Github,
  Star,
} from "lucide-react";
import toast from "react-hot-toast";
import API from "../../api/axios";
import Loader from "../../components/Loader";

const emptyForm = {
  title: "",
  description: "",
  category: "",
  technologies: "",
  image: "",
  liveLink: "",
  githubLink: "",
  featured: false,
};

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const fetchProjects = () => {
    setLoading(true);
    API.get("/projects")
      .then((res) => setProjects(res.data.data))
      .catch(() => toast.error("Failed to load projects"))
      .finally(() => setLoading(false));
  };

  useEffect(fetchProjects, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  };

  const openEdit = (project) => {
    setEditing(project._id);
    setForm({
      ...project,
      technologies: project.technologies?.join(", ") || "",
    });
    setModalOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title || !form.description) {
      toast.error("Title and description are required");
      return;
    }
    setSaving(true);

    const payload = {
      ...form,
      technologies: form.technologies
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
    };

    try {
      if (editing) {
        await API.put(`/projects/${editing}`, payload);
        toast.success("Project updated!");
      } else {
        await API.post("/projects", payload);
        toast.success("Project added!");
      }
      setModalOpen(false);
      fetchProjects();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save project");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    try {
      await API.delete(`/projects/${id}`);
      toast.success("Project deleted");
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch {
      toast.error("Failed to delete project");
    }
  };

  if (loading) return <Loader label="Loading projects..." />;

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-xl font-bold text-white">
            Manage Projects
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {projects.length} project{projects.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <button onClick={openAdd} className="btn-primary text-sm py-2.5 px-5">
          <Plus size={18} /> Add Project
        </button>
      </div>

      {/* Grid */}
      {projects.length === 0 ? (
        <div className="glass p-12 text-center">
          <p className="text-slate-400 mb-4">No projects yet.</p>
          <button onClick={openAdd} className="btn-ghost text-sm">
            <Plus size={16} /> Add your first project
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p) => (
            <div
              key={p._id}
              className="glass overflow-hidden group border border-white/10"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={
                    p.image ||
                    "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=600&q=80"
                  }
                  alt={p.title}
                  className="w-full h-full object-cover"
                />
                {p.featured && (
                  <span className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-amber-500/90 text-white">
                    <Star size={11} className="fill-white" /> Featured
                  </span>
                )}
              </div>
              <div className="p-4">
                {p.category && (
                  <span className="text-xs text-primary-300">{p.category}</span>
                )}
                <h3 className="font-semibold text-white text-sm mt-1 mb-2">
                  {p.title}
                </h3>
                <p className="text-slate-500 text-xs line-clamp-2 mb-3">
                  {p.description}
                </p>
                <div className="flex items-center gap-2 mb-3">
                  {p.liveLink && (
                    <a
                      href={p.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-accent-400 transition"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                  {p.githubLink && (
                    <a
                      href={p.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-white transition"
                    >
                      <Github size={15} />
                    </a>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(p)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-primary-500/40 text-xs transition"
                  >
                    <Pencil size={13} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 text-xs transition"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setModalOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto"
            >
              <div className="bg-dark-100 border border-white/10 rounded-2xl w-full max-w-2xl my-8 max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-dark-100 flex items-center justify-between p-6 border-b border-white/10 z-10">
                  <h3 className="font-display text-lg font-bold text-white">
                    {editing ? "Edit Project" : "Add New Project"}
                  </h3>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10"
                  >
                    <X size={20} />
                  </button>
                </div>

                <form onSubmit={handleSave} className="p-6 space-y-5">
                  <div>
                    <label className="input-label">Project Title *</label>
                    <input
                      name="title"
                      value={form.title}
                      onChange={handleChange}
                      placeholder="My Awesome Project"
                      className="input"
                      required
                    />
                  </div>

                  <div>
                    <label className="input-label">Description *</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Brief description of the project..."
                      className="input resize-none"
                      required
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="input-label">Category</label>
                      <input
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        placeholder="e.g. MERN Stack, Next.js"
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="input-label">
                        Technologies (comma separated)
                      </label>
                      <input
                        name="technologies"
                        value={form.technologies}
                        onChange={handleChange}
                        placeholder="React, Node, MongoDB"
                        className="input"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="input-label">Image URL</label>
                    <input
                      name="image"
                      value={form.image}
                      onChange={handleChange}
                      placeholder="https://..."
                      className="input"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="input-label">Live Demo Link</label>
                      <input
                        name="liveLink"
                        value={form.liveLink}
                        onChange={handleChange}
                        placeholder="https://..."
                        className="input"
                      />
                    </div>
                    <div>
                      <label className="input-label">GitHub Link</label>
                      <input
                        name="githubLink"
                        value={form.githubLink}
                        onChange={handleChange}
                        placeholder="https://github.com/..."
                        className="input"
                      />
                    </div>
                  </div>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={form.featured}
                      onChange={handleChange}
                      className="w-4 h-4 accent-primary-600"
                    />
                    <span className="text-slate-300 text-sm">
                      Mark as featured project
                    </span>
                  </label>

                  <div className="flex gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="flex-1 btn-ghost text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="flex-1 btn-primary text-sm disabled:opacity-60"
                    >
                      {saving ? (
                        <>
                          <Loader2 size={16} className="animate-spin" /> Saving...
                        </>
                      ) : editing ? (
                        "Update Project"
                      ) : (
                        "Add Project"
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
