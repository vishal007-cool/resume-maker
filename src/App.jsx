import React, { useState, useEffect, useRef } from 'react';
import { 
  Plus, 
  Trash2, 
  Download, 
  Sparkles, 
  Briefcase, 
  GraduationCap, 
  User, 
  Mail, 
  Phone, 
  Globe, 
  MapPin, 
  Layers,
  ChevronRight,
  ChevronLeft,
  Loader2,
  Printer
} from 'lucide-react';

const apiKey = ""; // Environment handles this

const App = () => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [resumeData, setResumeData] = useState({
    personalInfo: {
      fullName: "Alex Johnson",
      email: "alex.j@example.com",
      phone: "+1 555-0123",
      website: "alexj.dev",
      location: "San Francisco, CA",
      jobTitle: "Senior Software Engineer",
      summary: "Innovative Software Engineer with 8+ years of experience in building scalable web applications. Expert in React, Node.js, and Cloud Architecture."
    },
    experience: [
      {
        id: 1,
        company: "TechCorp Systems",
        position: "Lead Developer",
        location: "Remote",
        startDate: "2021-01",
        endDate: "Present",
        description: "Led a team of 12 engineers to rebuild the core dashboard, improving performance by 40%. Implemented CI/CD pipelines and mentored junior developers."
      }
    ],
    education: [
      {
        id: 1,
        school: "University of Technology",
        degree: "B.S. Computer Science",
        location: "Austin, TX",
        startDate: "2012",
        endDate: "2016",
        description: "Focused on Distributed Systems and AI."
      }
    ],
    skills: ["React", "TypeScript", "Node.js", "AWS", "GraphQL", "System Design"],
  });

  // AI Generation Function using Gemini
  const generateAIContent = async (type, context) => {
    setLoading(true);
    try {
      let prompt = "";
      if (type === 'summary') {
        prompt = `Generate a professional resume summary for a ${context.jobTitle} with these skills: ${context.skills.join(', ')}. Keep it under 60 words and make it high-impact.`;
      } else if (type === 'experience') {
        prompt = `Write 3 professional, results-oriented bullet points for a ${context.position} at ${context.company}. Focus on measurable achievements.`;
      }

      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      });

      const result = await response.json();
      const text = result.candidates?.[0]?.content?.parts?.[0]?.text || "Failed to generate content.";
      
      if (type === 'summary') {
        setResumeData(prev => ({
          ...prev,
          personalInfo: { ...prev.personalInfo, summary: text.trim() }
        }));
      } else {
        // Return text for specific field updates
        return text.trim();
      }
    } catch (error) {
      console.error("AI Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setResumeData(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [name]: value }
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { id: Date.now(), company: '', position: '', location: '', startDate: '', endDate: '', description: '' }]
    }));
  };

  const updateExperience = (id, field, value) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const removeExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addSkill = (skill) => {
    if (skill && !resumeData.skills.includes(skill)) {
      setResumeData(prev => ({ ...prev, skills: [...prev.skills, skill] }));
    }
  };

  const removeSkill = (skillToRemove) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skillToRemove)
    }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10 no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">Vishal  Resume Maker</h1>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all font-medium"
          >
            <Printer className="w-4 h-4" />
            Download PDF
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Editor Side */}
        <div className="space-y-6 no-print">
          {/* Navigation Tabs */}
          <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-200 overflow-x-auto">
            {[
              { id: 1, label: 'Profile', icon: User },
              { id: 2, label: 'Experience', icon: Briefcase },
              { id: 3, label: 'Education', icon: GraduationCap },
              { id: 4, label: 'Skills', icon: Layers }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setStep(item.id)}
                className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${
                  step === item.id ? 'bg-blue-50 text-blue-600 shadow-sm' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </button>
            ))}
          </div>

          {/* Form Content */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 min-h-[500px]">
            {step === 1 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold border-b pb-2">Personal Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Full Name" name="fullName" value={resumeData.personalInfo.fullName} onChange={handlePersonalChange} />
                  <Input label="Job Title" name="jobTitle" value={resumeData.personalInfo.jobTitle} onChange={handlePersonalChange} />
                  <Input label="Email" name="email" value={resumeData.personalInfo.email} onChange={handlePersonalChange} />
                  <Input label="Phone" name="phone" value={resumeData.personalInfo.phone} onChange={handlePersonalChange} />
                  <Input label="Location" name="location" value={resumeData.personalInfo.location} onChange={handlePersonalChange} />
                  <Input label="Website" name="website" value={resumeData.personalInfo.website} onChange={handlePersonalChange} />
                </div>
                <div className="mt-4">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase text-slate-500 tracking-wider">Professional Summary</label>
                    <button 
                      onClick={() => generateAIContent('summary', { 
                        jobTitle: resumeData.personalInfo.jobTitle, 
                        skills: resumeData.skills 
                      })}
                      disabled={loading}
                      className="text-xs flex items-center gap-1 text-blue-600 font-bold hover:text-blue-700 disabled:opacity-50"
                    >
                      {loading ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                      Generate with AI
                    </button>
                  </div>
                  <textarea 
                    name="summary"
                    value={resumeData.personalInfo.summary}
                    onChange={handlePersonalChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm outline-none"
                    placeholder="Write a brief overview of your professional background..."
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-lg font-bold">Work Experience</h3>
                  <button onClick={addExperience} className="text-blue-600 hover:bg-blue-50 p-1 rounded-full transition-all">
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
                {resumeData.experience.map((exp, index) => (
                  <div key={exp.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 relative group">
                    <button 
                      onClick={() => removeExperience(exp.id)}
                      className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <Input label="Company" value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} />
                      <Input label="Position" value={exp.position} onChange={(e) => updateExperience(exp.id, 'position', e.target.value)} />
                      <Input label="Start Date" type="month" value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} />
                      <Input label="End Date" type="month" value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} />
                    </div>
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <label className="text-[10px] font-bold uppercase text-slate-400">Description / Achievements</label>
                        <button 
                          onClick={async () => {
                            const newContent = await generateAIContent('experience', exp);
                            if (newContent) updateExperience(exp.id, 'description', newContent);
                          }}
                          className="text-[10px] text-blue-600 font-bold flex items-center gap-1 hover:underline"
                        >
                          <Sparkles className="w-2 h-2" /> Optimize with AI
                        </button>
                      </div>
                      <textarea 
                        value={exp.description}
                        onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                        rows={3}
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="text-lg font-bold">Education</h3>
                  <button onClick={() => {
                    setResumeData(prev => ({
                      ...prev,
                      education: [...prev.education, { id: Date.now(), school: '', degree: '', location: '', startDate: '', endDate: '' }]
                    }))
                  }} className="text-blue-600 hover:bg-blue-50 p-1 rounded-full transition-all">
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
                {resumeData.education.map((edu) => (
                  <div key={edu.id} className="p-4 bg-slate-50 rounded-xl border border-slate-100 relative">
                     <div className="grid grid-cols-2 gap-4">
                      <Input label="School" value={edu.school} onChange={(e) => {
                         setResumeData(prev => ({
                          ...prev,
                          education: prev.education.map(item => item.id === edu.id ? { ...item, school: e.target.value } : item)
                        }));
                      }} />
                      <Input label="Degree" value={edu.degree} onChange={(e) => {
                         setResumeData(prev => ({
                          ...prev,
                          education: prev.education.map(item => item.id === edu.id ? { ...item, degree: e.target.value } : item)
                        }));
                      }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold border-b pb-2">Skills & Expertise</h3>
                <div className="flex flex-wrap gap-2 mb-4">
                  {resumeData.skills.map(skill => (
                    <span key={skill} className="flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                      {skill}
                      <button onClick={() => removeSkill(skill)}><Trash2 className="w-3 h-3 hover:text-red-500" /></button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Add a skill (e.g. Python)"
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-lg outline-none text-sm focus:border-blue-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        addSkill(e.target.value);
                        e.target.value = '';
                      }
                    }}
                  />
                  <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-bold">Add</button>
                </div>
                <p className="text-[10px] text-slate-400">Tip: Press Enter to quickly add skills</p>
              </div>
            )}
          </div>

          <div className="flex justify-between items-center px-2">
             <button 
              onClick={() => setStep(s => Math.max(1, s - 1))}
              disabled={step === 1}
              className="flex items-center gap-1 text-slate-500 hover:text-slate-900 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>
            <button 
              onClick={() => setStep(s => Math.min(4, s + 1))}
              disabled={step === 4}
              className="flex items-center gap-1 bg-slate-900 text-white px-6 py-2 rounded-xl font-bold hover:bg-slate-800 disabled:opacity-30"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Preview Side */}
        <div className="print:block print:p-0">
          <div id="resume-preview" className="bg-white shadow-2xl rounded-sm p-[1in] min-h-[11in] w-full max-w-[8.5in] mx-auto border border-slate-100 print:shadow-none print:border-none print:m-0 overflow-hidden">
            
            {/* Resume Content */}
            <div className="space-y-8">
              {/* Header */}
              <div className="text-center space-y-3 border-b-2 border-slate-900 pb-6">
                <h2 className="text-4xl font-extrabold uppercase tracking-tighter text-slate-900">{resumeData.personalInfo.fullName}</h2>
                <p className="text-lg font-bold text-blue-600 uppercase tracking-widest">{resumeData.personalInfo.jobTitle}</p>
                
                <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
                  <div className="flex items-center gap-1.5"><Mail className="w-3 h-3" /> {resumeData.personalInfo.email}</div>
                  <div className="flex items-center gap-1.5"><Phone className="w-3 h-3" /> {resumeData.personalInfo.phone}</div>
                  <div className="flex items-center gap-1.5"><Globe className="w-3 h-3" /> {resumeData.personalInfo.website}</div>
                  <div className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> {resumeData.personalInfo.location}</div>
                </div>
              </div>

              {/* Summary */}
              {resumeData.personalInfo.summary && (
                <section>
                  <SectionTitle title="Professional Profile" />
                  <p className="text-sm leading-relaxed text-slate-700 italic">
                    {resumeData.personalInfo.summary}
                  </p>
                </section>
              )}

              {/* Experience */}
              {resumeData.experience.length > 0 && (
                <section>
                  <SectionTitle title="Work Experience" />
                  <div className="space-y-6">
                    {resumeData.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex justify-between items-baseline mb-1">
                          <h4 className="font-bold text-slate-900 uppercase tracking-tight">{exp.position}</h4>
                          <span className="text-xs font-bold text-slate-400">{exp.startDate} – {exp.endDate}</span>
                        </div>
                        <div className="flex justify-between items-baseline mb-2">
                          <p className="text-sm font-bold text-blue-600">{exp.company}</p>
                          <span className="text-xs text-slate-400">{exp.location}</span>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                          {exp.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              <div className="grid grid-cols-2 gap-8">
                {/* Education */}
                {resumeData.education.length > 0 && (
                  <section>
                    <SectionTitle title="Education" />
                    <div className="space-y-4">
                      {resumeData.education.map((edu) => (
                        <div key={edu.id}>
                          <h4 className="text-sm font-bold text-slate-900">{edu.degree}</h4>
                          <p className="text-sm text-blue-600 font-medium">{edu.school}</p>
                          <span className="text-[10px] text-slate-400 font-bold uppercase">{edu.startDate} – {edu.endDate}</span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {/* Skills */}
                {resumeData.skills.length > 0 && (
                  <section>
                    <SectionTitle title="Expertise" />
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                      {resumeData.skills.map((skill) => (
                        <span key={skill} className="text-sm text-slate-700 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Global Print Styles */}
      <style>{`
        @media print {
          body {
            background: white !important;
            margin: 0;
            padding: 0;
          }
          .no-print {
            display: none !important;
          }
          #resume-preview {
            width: 100% !important;
            max-width: 100% !important;
            border: none !important;
            padding: 0.5in !important;
            margin: 0 !important;
          }
        }
      `}</style>
    </div>
  );
};

// Sub-components
const Input = ({ label, name, value, onChange, type = "text" }) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">{label}</label>
    <input 
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="px-4 py-2 rounded-lg border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
      placeholder={label}
    />
  </div>
);

const SectionTitle = ({ title }) => (
  <h3 className="text-sm font-black uppercase text-slate-900 border-b-2 border-slate-200 mb-4 pb-1 tracking-widest flex items-center justify-between">
    {title}
  </h3>
);

export default App;