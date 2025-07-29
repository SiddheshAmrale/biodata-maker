import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const defaultSections = [
  {
    name: "Personal Details",
    fields: [
      { label: "Name", value: "", required: true },
      { label: "Date Of Birth", value: "", required: true },
      { label: "Place Of Birth", value: "", required: true },
      { label: "Time Of Birth", value: "", required: false },
      { label: "Rashi", value: "", required: false },
      { label: "Nakshatra", value: "", required: false },
      { label: "Complexion", value: "", required: false },
      { label: "Height", value: "", required: false },
      { label: "Gotra", value: "", required: false },
      { label: "Bachelors", value: "", required: false },
      { label: "Work", value: "", required: false },
    ],
  },
  {
    name: "Family Details",
    fields: [
      { label: "Father's Name", value: "", required: false },
      { label: "Father's Occupation", value: "", required: false },
      { label: "Mother's Name", value: "", required: false },
      { label: "Mother's Occupation", value: "", required: false },
      { label: "Siblings", value: "", required: false },
    ],
  },
  {
    name: "Contact Details",
    fields: [
      { label: "Contact Person", value: "", required: false },
      { label: "Contact Number", value: "", required: false },
      { label: "Email ID", value: "", required: false },
      { label: "Residential Address", value: "", required: false },
    ],
  },
];

const templates = [
  { id: 1, name: "Classic White", color: "#fff" },
  { id: 2, name: "Elegant Brown", color: "#bfa16c" },
  { id: 3, name: "Red Border", color: "#e11d48" },
  { id: 4, name: "Blue Center", color: "#2563eb" },
  { id: 5, name: "Pink Girl", color: "#ec4899" },
  { id: 6, name: "Green Theme", color: "#10b981" },
];

// Helper for template backgrounds
function TemplateBackground({ templateId, children }: { templateId: number; children: React.ReactNode }) {
  if (templateId === 3) {
    // Red Border
    return (
      <div style={{ border: '6px solid #e11d48', borderRadius: 24, background: '#fff', padding: 32, position: 'relative' }}>
        {children}
      </div>
    );
  }
  if (templateId === 2) {
    // Elegant Brown
    return (
      <div style={{ border: '4px solid #bfa16c', borderRadius: 16, background: '#f9f6f1', padding: 32, position: 'relative' }}>
        <svg width="100%" height="32" viewBox="0 0 400 32" fill="none" style={{ position: 'absolute', top: 0, left: 0 }}>
          <rect x="0" y="0" width="400" height="8" fill="#bfa16c" />
        </svg>
        {children}
      </div>
    );
  }
  if (templateId === 4) {
    // Blue Center
    return (
      <div style={{ background: 'linear-gradient(180deg, #2563eb 0%, #fff 100%)', borderRadius: 24, padding: 32, border: '2px solid #2563eb', position: 'relative' }}>
        {children}
      </div>
    );
  }
  if (templateId === 1) {
    // Classic White
    return (
      <div style={{ border: '2px solid #e5e7eb', borderRadius: 16, background: '#fff', padding: 32 }}>
        {children}
      </div>
    );
  }
  if (templateId === 5) {
    // Pink Girl
    return (
      <div style={{ border: '4px dashed #ec4899', borderRadius: 24, background: '#fff0f6', padding: 32, position: 'relative' }}>
        <svg width="100%" height="32" viewBox="0 0 400 32" fill="none" style={{ position: 'absolute', top: 0, left: 0 }}>
          <ellipse cx="200" cy="16" rx="180" ry="8" fill="#f9a8d4" />
        </svg>
        {children}
      </div>
    );
  }
  if (templateId === 6) {
    // Green Theme
    return (
      <div style={{ border: '4px solid #10b981', borderRadius: 24, background: '#f0fdf4', padding: 32, position: 'relative' }}>
        <svg width="100%" height="32" viewBox="0 0 400 32" fill="none" style={{ position: 'absolute', top: 0, left: 0 }}>
          <rect x="0" y="0" width="400" height="8" fill="#10b981" />
        </svg>
        {children}
      </div>
    );
  }
  // Default
  return (
    <div style={{ background: templates.find(t => t.id === templateId)?.color || '#fff', borderRadius: 16, padding: 32 }}>
      {children}
    </div>
  );
}

export default function CreateBiodata() {
  const [sections, setSections] = useState(defaultSections);
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState(1);
  const [exporting, setExporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Handlers for fields
  const handleFieldChange = (sIdx: number, fIdx: number, value: string) => {
    setSections(sections => {
      const updated = [...sections];
      updated[sIdx] = {
        ...updated[sIdx],
        fields: updated[sIdx].fields.map((f, i) => i === fIdx ? { ...f, value } : f),
      };
      return updated;
    });
  };
  const handleRemoveField = (sIdx: number, fIdx: number) => {
    setSections(sections => {
      const updated = [...sections];
      updated[sIdx] = {
        ...updated[sIdx],
        fields: updated[sIdx].fields.filter((_, i) => i !== fIdx),
      };
      return updated;
    });
  };
  const handleRenameField = (sIdx: number, fIdx: number, newLabel: string) => {
    setSections(sections => {
      const updated = [...sections];
      updated[sIdx] = {
        ...updated[sIdx],
        fields: updated[sIdx].fields.map((f, i) => i === fIdx ? { ...f, label: newLabel } : f),
      };
      return updated;
    });
  };
  const handleAddField = (sIdx: number) => {
    setSections(sections => {
      const updated = [...sections];
      updated[sIdx] = {
        ...updated[sIdx],
        fields: [...updated[sIdx].fields, { label: "New Field", value: "", required: false }],
      };
      return updated;
    });
  };

  // Handlers for sections
  const handleRemoveSection = (sIdx: number) => {
    setSections(sections => sections.filter((_, i) => i !== sIdx));
  };
  const handleRenameSection = (sIdx: number, newName: string) => {
    setSections(sections => {
      const updated = [...sections];
      updated[sIdx] = { ...updated[sIdx], name: newName };
      return updated;
    });
  };
  const handleAddSection = () => {
    setSections(sections => [
      ...sections,
      { name: "New Section", fields: [] },
    ]);
  };

  // Photo upload
  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) {
      setPhotoError("File size exceeds 20MB limit.");
      setPhoto(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      setPhoto(ev.target?.result as string);
      setPhotoError(null);
    };
    reader.readAsDataURL(file);
  };

  // PDF Export Handler
  const handleExportPDF = async (e: React.FormEvent) => {
    e.preventDefault();
    setExporting(true);
    try {
      if (!previewRef.current) return;
      const canvas = await html2canvas(previewRef.current, { scale: 2, useCORS: true });
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = pageWidth;
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save("biodata.pdf");
    } finally {
      setExporting(false);
    }
  };

  return (
    <main className="max-w-3xl mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-6 text-center text-[var(--color-primary)]">Create Your Marriage Biodata</h1>
      <form className="space-y-8" onSubmit={handleExportPDF}>
        {/* Photo Upload */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-32 h-32 rounded-full bg-gray-200 flex items-center justify-center mb-2 overflow-hidden">
            {photo ? (
              <img src={photo} alt="Profile" className="object-cover w-full h-full" />
            ) : (
              <span className="text-gray-400">Photo</span>
            )}
          </div>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            ref={fileInputRef}
            onChange={handlePhotoChange}
          />
          <button
            type="button"
            className="text-[var(--color-primary)] underline"
            onClick={() => fileInputRef.current?.click()}
          >
            Upload Photo
          </button>
          <span className="text-xs text-gray-500 mt-1">Up to 20MB</span>
          {photoError && <span className="text-xs text-red-500 mt-1">{photoError}</span>}
        </div>
        {/* Dynamic Sections */}
        {sections.map((section, sIdx) => (
          <section key={sIdx} className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <input
                className="text-xl font-semibold text-[var(--color-primary)] bg-transparent border-b border-dashed border-[var(--color-primary)] focus:outline-none focus:border-solid"
                value={section.name}
                onChange={e => handleRenameSection(sIdx, e.target.value)}
              />
              <div className="flex gap-2">
                <button type="button" className="text-xs text-red-500" onClick={() => handleRemoveSection(sIdx)}>Remove Section</button>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {section.fields.map((field, fIdx) => (
                <div key={fIdx} className="flex flex-col relative">
                  <div className="flex items-center gap-2 mb-1">
                    <input
                      className="font-medium bg-transparent border-b border-dashed border-gray-400 focus:outline-none focus:border-[var(--color-primary)] flex-1"
                      value={field.label}
                      onChange={e => handleRenameField(sIdx, fIdx, e.target.value)}
                    />
                    {field.required && <span className="text-red-500">*</span>}
                  </div>
                  <input
                    type="text"
                    className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
                    value={field.value}
                    required={field.required}
                    onChange={e => handleFieldChange(sIdx, fIdx, e.target.value)}
                  />
                  <div className="flex gap-2 mt-1">
                    <button type="button" className="text-xs text-red-500" onClick={() => handleRemoveField(sIdx, fIdx)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>
            <button type="button" className="mt-4 text-[var(--color-accent)] underline" onClick={() => handleAddField(sIdx)}>+ Add Field</button>
          </section>
        ))}
        <button type="button" className="w-full py-2 rounded bg-[var(--color-accent)] text-white font-semibold mb-4" onClick={handleAddSection}>+ Add Section</button>
        {/* Template Selection */}
        <div className="mt-8">
          <h2 className="text-xl font-semibold text-[var(--color-primary)] mb-2">Choose a Template</h2>
          <div className="flex gap-4">
            {templates.map((tpl) => (
              <div
                key={tpl.id}
                className={`w-24 h-32 rounded shadow flex items-center justify-center cursor-pointer border-2 transition ${selectedTemplate === tpl.id ? 'border-[var(--color-primary)]' : 'border-transparent'}`}
                style={{ background: tpl.color }}
                onClick={() => setSelectedTemplate(tpl.id)}
              >
                <span className="font-semibold text-xs text-gray-700 dark:text-gray-100 text-center p-2">{tpl.name}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Preview for PDF Export */}
        <div className="mt-10 mb-6">
          <h2 className="text-xl font-semibold text-[var(--color-primary)] mb-2">Preview</h2>
          <div ref={previewRef} className="max-w-2xl mx-auto">
            <TemplateBackground templateId={selectedTemplate}>
              <div className="flex flex-col items-center mb-6">
                {photo && <img src={photo} alt="Profile" className="w-28 h-28 rounded-full object-cover mb-2" />}
                <h3 className="text-2xl font-bold text-[var(--color-primary)]">Marriage Biodata</h3>
              </div>
              {sections.map((section, sIdx) => (
                <div key={sIdx} className="mb-4">
                  <h4 className="text-lg font-semibold text-[var(--color-primary)] mb-1">{section.name}</h4>
                  <ul className="space-y-1">
                    {section.fields.map((field, fIdx) => (
                      <li key={fIdx} className="flex gap-2">
                        <span className="font-medium">{field.label}:</span>
                        <span>{field.value}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </TemplateBackground>
          </div>
        </div>
        {/* Submit Button */}
        <div className="text-center mt-10">
          <button type="submit" className="px-8 py-3 rounded-full bg-[var(--color-primary)] text-white font-semibold text-lg shadow-lg hover:bg-[var(--color-secondary)] transition" disabled={exporting}>
            {exporting ? 'Exporting PDF...' : 'Download PDF'}
          </button>
        </div>
      </form>
    </main>
  );
} 