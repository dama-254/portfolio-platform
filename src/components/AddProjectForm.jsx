import React, { useState } from "react";
const EMPTY_FORM = { title: "", category: "", description: "", tags: "", year: new Date().getFullYear().toString(), image: "" };
function AddProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }
  function validate() {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.category.trim()) newErrors.category = "Category is required.";
    if (!formData.description.trim()) newErrors.description = "Description is required.";
    return newErrors;
  }
  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) { setErrors(newErrors); return; }
    const newProject = { id: Date.now(), title: formData.title.trim(), category: formData.category.trim(), description: formData.description.trim(), tags: formData.tags.split(",").map((t) => t.trim()).filter(Boolean), year: formData.year || new Date().getFullYear().toString(), image: formData.image.trim() || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80" };
    onAddProject(newProject);
    setFormData(EMPTY_FORM);
    setErrors({});
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  }
  return (
    <section className="add-form-section" id="add-project">
      <div className="add-form-inner">
        <div className="form-header">
          <h2 className="form-title">Add New Project</h2>
          <p className="form-sub">Showcase your latest work by adding it to the portfolio.</p>
        </div>
        {submitted && <div className="success-banner" role="status">✓ Project added successfully!</div>}
        <form className="add-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title" className="form-label">Project Title <span className="required">*</span></label>
              <input type="text" id="title" name="title" className={`form-input ${errors.title ? "input-error" : ""}`} placeholder="e.g. Brand Identity" value={formData.title} onChange={handleChange} />
              {errors.title && <span className="error-msg">{errors.title}</span>}
            </div>
            <div className="form-group">
              <label htmlFor="category" className="form-label">Category <span className="required">*</span></label>
              <input type="text" id="category" name="category" className={`form-input ${errors.category ? "input-error" : ""}`} placeholder="e.g. Branding" value={formData.category} onChange={handleChange} />
              {errors.category && <span className="error-msg">{errors.category}</span>}
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="description" className="form-label">Description <span className="required">*</span></label>
            <textarea id="description" name="description" className={`form-textarea ${errors.description ? "input-error" : ""}`} placeholder="Briefly describe the project…" rows={3} value={formData.description} onChange={handleChange} />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tags" className="form-label">Tags <span className="optional">(comma separated)</span></label>
              <input type="text" id="tags" name="tags" className="form-input" placeholder="e.g. Logo, Print" value={formData.tags} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label htmlFor="year" className="form-label">Year</label>
              <input type="text" id="year" name="year" className="form-input" placeholder="e.g. 2024" value={formData.year} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="image" className="form-label">Image URL <span className="optional">(optional)</span></label>
            <input type="url" id="image" name="image" className="form-input" placeholder="https://..." value={formData.image} onChange={handleChange} />
          </div>
          <button type="submit" className="submit-btn">Add to Portfolio ◆</button>
        </form>
      </div>
    </section>
  );
}
export default AddProjectForm;
