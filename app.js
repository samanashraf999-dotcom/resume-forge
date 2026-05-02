const { useState, useCallback, useRef, useEffect } = React;

// ─── Icons (inline SVG helpers) ───
const icons = {
  user: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>,
  education: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>,
  briefcase: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  skills: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  plus: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>,
  trash: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>,
  mail: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
  phone: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>,
  location: <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  eye: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>,
  eyeOff: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7 1.274-4.057 5.064-7 9.542-7 1.138 0 2.23.19 3.24.54m5.842 2.569A10.05 10.05 0 0121.542 12c-1.274 4.057-5.064 7-9.542 7-1.138 0-2.23-.19-3.24-.54M15 12a3 3 0 11-6 0 3 3 0 016 0zm-9 9l18-18" /></svg>,
  lock: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>,
};

// ─── Default State ───
const defaultData = {
  personal: { fullName: '', title: '', email: '', phone: '', location: '', summary: '', profilePic: '' },
  education: [{ id: 1, school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }],
  experience: [{ id: 1, company: '', position: '', startDate: '', endDate: '', description: '' }],
  skills: [''],
};

const breakLongWords = (str) => {
  if (typeof str !== 'string') return str;
  return str.replace(/(\S{15})/g, '$1\u200B');
};

// ─── Reusable Input Component ───
function Input({ label, value, onChange, type = 'text', placeholder = '', icon = null, suffix = null }) {
  return (
    <div className="space-y-1">
      {label && <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</label>}
      <div className="relative group">
        {icon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-brand-400 transition-colors">
            {icon}
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full ${icon ? 'pl-10' : 'px-3'} ${suffix ? 'pr-10' : 'px-3'} py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/50 transition-all duration-200`}
        />
        {suffix && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {suffix}
          </div>
        )}
      </div>
    </div>
  );
}

function TextArea({ label, value, onChange, placeholder = '', rows = 3 }) {
  return (
    <div className="space-y-1">
      <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider">{label}</label>
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/50 transition-all duration-200 resize-none"
      />
    </div>
  );
}

// ─── Section Wrapper ───
function SectionCard({ icon, title, children, accentColor = 'brand' }) {
  return (
    <div className="section-card bg-slate-800/40 backdrop-blur-sm border border-slate-700/40 rounded-xl p-5 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="p-2 bg-brand-500/10 text-brand-400 rounded-lg">{icon}</div>
        <h2 className="text-base font-semibold text-slate-200 font-display">{title}</h2>
      </div>
      {children}
    </div>
  );
}

// ─── Personal Info Form ───
function PersonalInfoForm({ data, onChange, user }) {
  const [uploading, setUploading] = React.useState(false);
  const update = (field) => (e) => onChange({ ...data, [field]: e.target.value });
  
  const handlePhoto = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Show preview immediately using FileReader
    const reader = new FileReader();
    reader.onloadend = () => onChange({ ...data, profilePic: reader.result });
    reader.readAsDataURL(file);

    // If user is logged in, upload to Supabase Storage
    if (user) {
      setUploading(true);
      try {
        const fileExt = file.name.split('.').pop();
        const fileName = `${user.id}-${Math.random()}.${fileExt}`;
        const filePath = `avatars/${fileName}`;

        const { error: uploadError, data: uploadData } = await supabaseClient.storage
          .from('profile_pictures')
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabaseClient.storage
          .from('profile_pictures')
          .getPublicUrl(filePath);

        onChange({ ...data, profilePic: publicUrl });
      } catch (err) {
        console.error('Upload failed:', err);
        alert('Photo upload failed, but preview is active.');
      } finally {
        setUploading(false);
      }
    }
  };

  const removePhoto = () => onChange({ ...data, profilePic: '' });
  
  return (
    <SectionCard icon={icons.user} title="Personal Information">
      {/* Photo Upload */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
        <div className="relative group">
          <div className="w-20 h-20 rounded-full bg-slate-700/50 border-2 border-dashed border-slate-600 flex items-center justify-center overflow-hidden transition-all duration-200 hover:border-brand-500/50">
            {data.profilePic ? (
              <img src={data.profilePic} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <svg className="w-8 h-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            )}
            {uploading && <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center"><svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg></div>}
          </div>
          {data.profilePic && (
            <button onClick={removePhoto} className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-lg" title="Remove photo">&times;</button>
          )}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <label className="block text-xs font-medium text-slate-400 uppercase tracking-wider mb-1.5">Profile Photo</label>
          <label className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-300 cursor-pointer hover:bg-slate-700/50 hover:border-brand-500/30 transition-all duration-200">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
            {uploading ? 'Uploading...' : (data.profilePic ? 'Change Photo' : 'Upload Photo')}
            <input type="file" accept="image/*" onChange={handlePhoto} className="hidden" disabled={uploading} />
          </label>
          <p className="text-[10px] text-slate-500 mt-1.5">JPG, PNG — Max 2MB recommended</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2"><Input label="Full Name" value={data.fullName} onChange={update('fullName')} placeholder="John Doe" /></div>
        <div className="sm:col-span-2"><Input label="Professional Title" value={data.title} onChange={update('title')} placeholder="Senior Software Engineer" /></div>
        <Input label="Email" value={data.email} onChange={update('email')} type="email" placeholder="john@example.com" />
        <Input label="Phone" value={data.phone} onChange={update('phone')} placeholder="+1 (555) 123-4567" />
        <div className="sm:col-span-2"><Input label="Location" value={data.location} onChange={update('location')} placeholder="San Francisco, CA" /></div>
        <div className="sm:col-span-2"><TextArea label="Professional Summary" value={data.summary} onChange={update('summary')} placeholder="Brief overview of your experience and goals..." rows={3} /></div>
      </div>
    </SectionCard>
  );
}

// ─── Education Form ───
function EducationForm({ items, onChange }) {
  const update = (idx, field) => (e) => {
    const updated = items.map((item, i) => i === idx ? { ...item, [field]: e.target.value } : item);
    onChange(updated);
  };
  const add = () => onChange([...items, { id: Date.now(), school: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }]);
  const remove = (idx) => items.length > 1 && onChange(items.filter((_, i) => i !== idx));

  return (
    <SectionCard icon={icons.education} title="Education">
      {items.map((item, idx) => (
        <div key={item.id} className="animate-slide-in space-y-3 p-3 bg-slate-900/30 rounded-lg border border-slate-700/30 relative group">
          {items.length > 1 && (
            <button onClick={() => remove(idx)} className="absolute top-2 right-2 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors opacity-0 group-hover:opacity-100">
              {icons.trash}
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2"><Input label="School / University" value={item.school} onChange={update(idx, 'school')} placeholder="MIT" /></div>
            <Input label="Degree" value={item.degree} onChange={update(idx, 'degree')} placeholder="Bachelor's" />
            <Input label="Field of Study" value={item.field} onChange={update(idx, 'field')} placeholder="Computer Science" />
            <Input label="Start Date" value={item.startDate} onChange={update(idx, 'startDate')} placeholder="Sep 2018" />
            <Input label="End Date" value={item.endDate} onChange={update(idx, 'endDate')} placeholder="Jun 2022" />
          </div>
        </div>
      ))}
      <button onClick={add} className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-700/50 text-slate-400 hover:text-brand-400 hover:border-brand-500/40 rounded-lg text-sm font-medium transition-all duration-200">
        {icons.plus} Add Education
      </button>
    </SectionCard>
  );
}

// ─── Experience Form ───
function ExperienceForm({ items, onChange }) {
  const update = (idx, field) => (e) => {
    const updated = items.map((item, i) => i === idx ? { ...item, [field]: e.target.value } : item);
    onChange(updated);
  };
  const add = () => onChange([...items, { id: Date.now(), company: '', position: '', startDate: '', endDate: '', description: '' }]);
  const remove = (idx) => items.length > 1 && onChange(items.filter((_, i) => i !== idx));

  return (
    <SectionCard icon={icons.briefcase} title="Work Experience">
      {items.map((item, idx) => (
        <div key={item.id} className="animate-slide-in space-y-3 p-3 bg-slate-900/30 rounded-lg border border-slate-700/30 relative group">
          {items.length > 1 && (
            <button onClick={() => remove(idx)} className="absolute top-2 right-2 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors opacity-0 group-hover:opacity-100">
              {icons.trash}
            </button>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Input label="Company" value={item.company} onChange={update(idx, 'company')} placeholder="Google" />
            <Input label="Position" value={item.position} onChange={update(idx, 'position')} placeholder="Software Engineer" />
            <Input label="Start Date" value={item.startDate} onChange={update(idx, 'startDate')} placeholder="Jan 2022" />
            <Input label="End Date" value={item.endDate} onChange={update(idx, 'endDate')} placeholder="Present" />
            <div className="col-span-2">
              <TextArea label="Description" value={item.description} onChange={update(idx, 'description')} placeholder="Key responsibilities and achievements..." rows={3} />
            </div>
          </div>
        </div>
      ))}
      <button onClick={add} className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-700/50 text-slate-400 hover:text-brand-400 hover:border-brand-500/40 rounded-lg text-sm font-medium transition-all duration-200">
        {icons.plus} Add Experience
      </button>
    </SectionCard>
  );
}

// ─── Skills Form ───
function SkillsForm({ items, onChange }) {
  const update = (idx) => (e) => {
    const updated = items.map((s, i) => i === idx ? e.target.value : s);
    onChange(updated);
  };
  const add = () => onChange([...items, '']);
  const remove = (idx) => items.length > 1 && onChange(items.filter((_, i) => i !== idx));

  return (
    <SectionCard icon={icons.skills} title="Skills">
      <div className="space-y-2">
        {items.map((skill, idx) => (
          <div key={idx} className="flex items-center gap-2 animate-slide-in">
            <input
              value={skill}
              onChange={update(idx)}
              placeholder="e.g. JavaScript, React, Node.js"
              className="flex-1 px-3 py-2.5 bg-slate-800/50 border border-slate-700/50 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500/50 transition-all duration-200"
            />
            {items.length > 1 && (
              <button onClick={() => remove(idx)} className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors">
                {icons.trash}
              </button>
            )}
          </div>
        ))}
      </div>
      <button onClick={add} className="w-full flex items-center justify-center gap-2 py-2.5 border-2 border-dashed border-slate-700/50 text-slate-400 hover:text-brand-400 hover:border-brand-500/40 rounded-lg text-sm font-medium transition-all duration-200">
        {icons.plus} Add Skill
      </button>
    </SectionCard>
  );
}

// ─── Shared helpers for preview ───
function usePreviewData(data) {
  const { personal, education, experience, skills } = data;
  return {
    personal,
    filledSkills: skills.filter(s => s.trim()),
    filledEdu: education.filter(e => e.school || e.degree),
    filledExp: experience.filter(e => e.company || e.position),
    hasContent: !!(personal.fullName || personal.title || personal.email),
  };
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-300">
      <svg className="w-16 h-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      <p className="text-sm font-sans">Start filling the form to see your resume</p>
    </div>
  );
}

// ─── Template 1: Classic (dark header) ───
function ClassicTemplate({ data }) {
  const { personal, filledSkills, filledEdu, filledExp, hasContent } = usePreviewData(data);
  const isEmpty = !hasContent && !filledExp.length && !filledEdu.length && !filledSkills.length;
  return (
    <div className="bg-white font-resume text-gray-800 min-h-[600px]">
      <div className="bg-gradient-to-r from-slate-800 to-slate-700 px-8 py-6 text-white">
        <div className="flex items-center gap-5">
          {personal.profilePic && <img src={personal.profilePic} alt="" className="w-16 h-16 rounded-full object-cover border-2 border-white/20 flex-shrink-0" />}
          <div>
            <h1 className="text-2xl font-bold tracking-tight">{personal.fullName || <span className="text-slate-400 italic font-normal text-lg">Your Full Name</span>}</h1>
            {personal.title && <p className="text-sm text-slate-300 mt-1 font-sans tracking-wide uppercase">{personal.title}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-300">
              {personal.email && <span className="flex items-center gap-1">{icons.mail} <span className="break-all">{personal.email}</span></span>}
              {personal.phone && <span className="flex items-center gap-1">{icons.phone} <span className="break-all">{personal.phone}</span></span>}
              {personal.location && <span className="flex items-center gap-1">{icons.location} <span className="break-all">{personal.location}</span></span>}
            </div>
          </div>
        </div>
      </div>
      <div className="px-8 py-6 space-y-5 text-sm">
        {personal.summary && <div><h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">Profile</h2><p className="text-gray-600 leading-relaxed text-[13px] whitespace-pre-wrap break-all">{breakLongWords(personal.summary)}</p></div>}
        {filledExp.length > 0 && <div className="break-inside-avoid"><h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Experience</h2><div className="space-y-3">{filledExp.map((exp, i) => <div key={i} className="break-inside-avoid"><div className="flex justify-between items-start"><div><h3 className="font-semibold text-gray-800 text-[13px] break-all">{breakLongWords(exp.position || 'Position')}</h3><p className="text-gray-500 text-[12px] break-all">{breakLongWords(exp.company)}</p></div>{(exp.startDate || exp.endDate) && <span className="text-[11px] text-gray-400 whitespace-nowrap ml-4">{exp.startDate}{exp.endDate ? ` — ${exp.endDate}` : ''}</span>}</div>{exp.description && <p className="text-gray-600 mt-1 leading-relaxed text-[12px] whitespace-pre-wrap break-all">{breakLongWords(exp.description)}</p>}</div>)}</div></div>}
        {filledEdu.length > 0 && <div className="break-inside-avoid"><h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-3">Education</h2><div className="space-y-2">{filledEdu.map((edu, i) => <div key={i} className="flex justify-between items-start break-inside-avoid"><div><h3 className="font-semibold text-gray-800 text-[13px] break-all">{breakLongWords(edu.school)}</h3><p className="text-gray-500 text-[12px] break-all">{breakLongWords([edu.degree, edu.field].filter(Boolean).join(' in '))}</p></div>{(edu.startDate || edu.endDate) && <span className="text-[11px] text-gray-400 whitespace-nowrap ml-4">{edu.startDate}{edu.endDate ? ` — ${edu.endDate}` : ''}</span>}</div>)}</div></div>}
        {filledSkills.length > 0 && <div><h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 border-b border-slate-200 pb-1 mb-2">Skills</h2><div className="flex flex-wrap gap-1.5">{filledSkills.map((s, i) => <span key={i} className="px-2.5 py-1 bg-slate-100 text-gray-700 rounded text-[11px] font-sans font-medium">{s}</span>)}</div></div>}
        {isEmpty && <EmptyState />}
      </div>
    </div>
  );
}

// ─── Template 2: Modern (colored sidebar) ───
function ModernTemplate({ data }) {
  const { personal, filledSkills, filledEdu, filledExp, hasContent } = usePreviewData(data);
  const isEmpty = !hasContent && !filledExp.length && !filledEdu.length && !filledSkills.length;
  return (
    <div className="bg-white font-resume text-gray-800 min-h-[600px] flex">
      {/* Sidebar */}
      <div className="w-[38%] bg-gradient-to-b from-indigo-600 to-indigo-800 px-5 py-7 text-white flex-shrink-0">
        <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold mb-4 mx-auto overflow-hidden border-2 border-white/20">
          {personal.profilePic ? <img src={personal.profilePic} alt="" className="w-full h-full object-cover" /> : (personal.fullName ? personal.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) : '?')}
        </div>
        <h1 className="text-lg font-bold text-center leading-tight">{personal.fullName || <span className="text-indigo-200 italic font-normal text-sm">Your Name</span>}</h1>
        {personal.title && <p className="text-[11px] text-indigo-200 text-center mt-1 uppercase tracking-wider">{personal.title}</p>}
        <div className="mt-5 space-y-2 text-[11px] text-indigo-100">
          {personal.email && <div className="flex items-center gap-2">{icons.mail}<span className="break-all">{personal.email}</span></div>}
          {personal.phone && <div className="flex items-center gap-2">{icons.phone}<span className="break-all">{personal.phone}</span></div>}
          {personal.location && <div className="flex items-center gap-2">{icons.location}<span className="break-all">{personal.location}</span></div>}
        </div>
        {filledSkills.length > 0 && (
          <div className="mt-6">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 border-b border-indigo-400/30 pb-1 mb-2">Skills</h2>
            <div className="flex flex-wrap gap-1.5">{filledSkills.map((s, i) => <span key={i} className="px-2 py-0.5 bg-white/15 rounded text-[10px]">{s}</span>)}</div>
          </div>
        )}
        {filledEdu.length > 0 && (
          <div className="mt-6 break-inside-avoid">
            <h2 className="text-[10px] font-bold uppercase tracking-widest text-indigo-200 border-b border-indigo-400/30 pb-1 mb-2">Education</h2>
            <div className="space-y-2">{filledEdu.map((edu, i) => <div key={i} className="break-inside-avoid"><h3 className="font-semibold text-[11px] break-all">{breakLongWords(edu.school)}</h3><p className="text-indigo-200 text-[10px] break-all">{breakLongWords([edu.degree, edu.field].filter(Boolean).join(' in '))}</p>{(edu.startDate || edu.endDate) && <p className="text-indigo-300 text-[9px] mt-0.5">{edu.startDate}{edu.endDate ? ` — ${edu.endDate}` : ''}</p>}</div>)}</div>
          </div>
        )}
      </div>
      {/* Main Content */}
      <div className="flex-1 px-6 py-7 text-sm">
        {personal.summary && <div className="mb-5"><h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-2">About Me</h2><p className="text-gray-600 leading-relaxed text-[12px] whitespace-pre-wrap break-all">{breakLongWords(personal.summary)}</p></div>}
        {filledExp.length > 0 && (
          <div className="break-inside-avoid">
            <h2 className="text-xs font-bold uppercase tracking-widest text-indigo-600 mb-3">Experience</h2>
            <div className="space-y-4">
              {filledExp.map((exp, i) => (
                <div key={i} className="relative pl-4 border-l-2 border-indigo-200 break-inside-avoid">
                  <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-indigo-500"></div>
                  <div className="flex justify-between items-start"><h3 className="font-semibold text-gray-800 text-[13px] break-all">{breakLongWords(exp.position || 'Position')}</h3>{(exp.startDate || exp.endDate) && <span className="text-[10px] text-gray-400 whitespace-nowrap ml-3">{exp.startDate}{exp.endDate ? ` — ${exp.endDate}` : ''}</span>}</div>
                  <p className="text-indigo-500 text-[11px] font-medium break-all">{breakLongWords(exp.company)}</p>
                  {exp.description && <p className="text-gray-600 mt-1 leading-relaxed text-[11px] whitespace-pre-wrap break-all">{breakLongWords(exp.description)}</p>}
                </div>
              ))}
            </div>
          </div>
        )}
        {isEmpty && <EmptyState />}
      </div>
    </div>
  );
}

// ─── Template 3: Minimal (clean lines) ───
function MinimalTemplate({ data }) {
  const { personal, filledSkills, filledEdu, filledExp, hasContent } = usePreviewData(data);
  const isEmpty = !hasContent && !filledExp.length && !filledEdu.length && !filledSkills.length;
  return (
    <div className="bg-white font-sans text-gray-800 min-h-[600px]">
      <div className="px-8 py-8">
        <div className="text-center border-b border-gray-200 pb-5 mb-5">
          {personal.profilePic && <img src={personal.profilePic} alt="" className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border border-gray-200" />}
          <h1 className="text-2xl font-light tracking-[0.15em] uppercase text-gray-800">{personal.fullName || <span className="text-gray-300 italic normal-case tracking-normal text-lg">Your Full Name</span>}</h1>
          {personal.title && <p className="text-xs text-gray-500 mt-1.5 tracking-widest uppercase">{personal.title}</p>}
          <div className="flex justify-center flex-wrap gap-x-3 gap-y-0.5 mt-3 text-[11px] text-gray-400">
            {personal.email && <span className="break-all">{personal.email}</span>}
            {personal.email && personal.phone && <span>•</span>}
            {personal.phone && <span className="break-all">{personal.phone}</span>}
            {(personal.email || personal.phone) && personal.location && <span>•</span>}
            {personal.location && <span className="break-all">{personal.location}</span>}
          </div>
        </div>
        <div className="space-y-5 text-sm">
          {personal.summary && <div><h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-2">Summary</h2><p className="text-gray-600 leading-relaxed text-[12px] font-light whitespace-pre-wrap break-all">{breakLongWords(personal.summary)}</p></div>}
          {filledExp.length > 0 && (
            <div className="break-inside-avoid">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Experience</h2>
              <div className="space-y-3">{filledExp.map((exp, i) => <div key={i} className="break-inside-avoid"><div className="flex justify-between items-baseline"><h3 className="font-medium text-gray-800 text-[13px] break-all">{breakLongWords(exp.position || 'Position')}<span className="font-light text-gray-400 break-all"> — {breakLongWords(exp.company)}</span></h3>{(exp.startDate || exp.endDate) && <span className="text-[10px] text-gray-400 whitespace-nowrap ml-3">{exp.startDate}{exp.endDate ? ` – ${exp.endDate}` : ''}</span>}</div>{exp.description && <p className="text-gray-500 mt-1 leading-relaxed text-[11px] font-light whitespace-pre-wrap break-all">{breakLongWords(exp.description)}</p>}</div>)}</div>
            </div>
          )}
          {filledEdu.length > 0 && (
            <div className="break-inside-avoid">
              <h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-3">Education</h2>
              <div className="space-y-2">{filledEdu.map((edu, i) => <div key={i} className="flex justify-between items-baseline break-inside-avoid"><div><h3 className="font-medium text-gray-800 text-[13px] break-all">{breakLongWords(edu.school)}<span className="font-light text-gray-400 break-all"> — {breakLongWords([edu.degree, edu.field].filter(Boolean).join(' in '))}</span></h3></div>{(edu.startDate || edu.endDate) && <span className="text-[10px] text-gray-400 whitespace-nowrap ml-3">{edu.startDate}{edu.endDate ? ` – ${edu.endDate}` : ''}</span>}</div>)}</div>
            </div>
          )}
          {filledSkills.length > 0 && <div><h2 className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400 mb-2">Skills</h2><p className="text-gray-600 text-[12px] font-light">{filledSkills.join('  •  ')}</p></div>}
          {isEmpty && <EmptyState />}
        </div>
      </div>
    </div>
  );
}

// ─── Template Picker ───
const TEMPLATES = [
  { id: 'classic', name: 'Classic', desc: 'Dark header, traditional layout', colors: ['#1e293b', '#334155', '#f8fafc'] },
  { id: 'modern', name: 'Modern', desc: 'Colored sidebar, timeline style', colors: ['#4f46e5', '#6366f1', '#f8fafc'] },
  { id: 'minimal', name: 'Minimal', desc: 'Clean lines, elegant spacing', colors: ['#ffffff', '#f1f5f9', '#e2e8f0'] },
];

function TemplatePicker({ selected, onSelect }) {
  return (
    <div className="flex gap-2.5">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          className={`flex-1 p-2.5 rounded-lg border-2 transition-all duration-200 text-left ${
            selected === t.id
              ? 'border-brand-500 bg-brand-500/10 shadow-lg shadow-brand-500/10'
              : 'border-slate-700/40 bg-slate-800/30 hover:border-slate-600'
          }`}
        >
          <div className="flex gap-1 mb-1.5">
            {t.colors.map((c, i) => <div key={i} className="w-3 h-3 rounded-sm" style={{ background: c, border: '1px solid rgba(255,255,255,0.1)' }} />)}
          </div>
          <p className={`text-xs font-semibold ${selected === t.id ? 'text-brand-300' : 'text-slate-300'}`}>{t.name}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">{t.desc}</p>
        </button>
      ))}
    </div>
  );
}

// ─── Auth Modal Component ───
function AuthModal({ isOpen, onClose, onAuthSuccess, showToast, requireLogin }) {
  const [authMode, setAuthMode] = useState('login'); // 'login', 'signup', 'reset'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (authMode === 'login') {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) throw error;
        showToast('Logged in successfully!');
        if (data.user) onAuthSuccess(data.user);
        onClose();
      } else if (authMode === 'signup') {
        const { data, error } = await supabaseClient.auth.signUp({ 
          email, 
          password,
          options: {
            emailRedirectTo: window.location.origin
          }
        });
        if (error) throw error;
        
        if (data.user && data.session) {
          // If auto-confirm is on or email verification is off
          showToast('Account created and logged in!');
          onAuthSuccess(data.user);
        } else {
          showToast('Account created! Please check your email to verify.');
        }
        onClose();
      } else if (authMode === 'reset') {
        const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin,
        });
        if (error) throw error;
        showToast('Password reset link sent to your email!');
        setAuthMode('login');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-8 shadow-2xl animate-fade-in">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-500/10 rounded-xl flex items-center justify-center text-brand-400">
              {authMode === 'login' ? icons.user : (authMode === 'signup' ? icons.plus : icons.lock)}
            </div>
            <h2 className="text-xl font-bold text-white font-display">
              {authMode === 'login' ? 'Welcome Back' : (authMode === 'signup' ? 'Create Account' : 'Reset Password')}
            </h2>
          </div>
          {!requireLogin && (
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors">&times;</button>
          )}
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input 
            label="Email Address" 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="name@example.com"
            icon={icons.mail}
          />
          
          {authMode !== 'reset' && (
            <Input 
              label="Password" 
              type={showPassword ? 'text' : 'password'} 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="••••••••"
              icon={icons.lock}
              suffix={
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-500 hover:text-brand-400 transition-colors"
                >
                  {showPassword ? icons.eyeOff : icons.eye}
                </button>
              }
            />
          )}

          {authMode === 'login' && (
            <div className="flex justify-end">
              <button 
                type="button" 
                onClick={() => setAuthMode('reset')}
                className="text-xs text-brand-400 hover:text-brand-300"
              >
                Forgot password?
              </button>
            </div>
          )}
          
          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <p className="text-[11px] text-red-400 leading-tight">{error}</p>
            </div>
          )}

          <button 
            type="submit" 
            disabled={loading}
            className="w-full py-3 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-xl transition-all shadow-lg shadow-brand-500/20 active:scale-[0.98]"
          >
            {loading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>
                Processing...
              </div>
            ) : (authMode === 'login' ? 'Login to Account' : (authMode === 'signup' ? 'Create Free Account' : 'Send Reset Link'))}
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 mt-8 space-y-2">
          {authMode === 'login' ? (
            <p>Don't have an account? <button onClick={() => setAuthMode('signup')} className="text-brand-400 hover:text-brand-300 font-semibold underline decoration-brand-500/30 underline-offset-4">Sign Up Now</button></p>
          ) : (
            <p>Already have an account? <button onClick={() => setAuthMode('login')} className="text-brand-400 hover:text-brand-300 font-semibold underline decoration-brand-500/30 underline-offset-4">Login Instead</button></p>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Live Resume Preview (router) ───
function ResumePreview({ data, template }) {
  const templates = { classic: ClassicTemplate, modern: ModernTemplate, minimal: MinimalTemplate };
  const Template = templates[template] || ClassicTemplate;
  return <Template data={data} />;
}

// ─── Main App ───
function App() {
  const [resumeData, setResumeData] = useState(defaultData);
  const [template, setTemplate] = useState('classic');
  const [user, setUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);
  const [sessionLoaded, setSessionLoaded] = useState(false);

  const updatePersonal = useCallback((personal) => setResumeData(prev => ({ ...prev, personal })), []);
  const updateEducation = useCallback((education) => setResumeData(prev => ({ ...prev, education })), []);
  const updateExperience = useCallback((experience) => setResumeData(prev => ({ ...prev, experience })), []);
  const updateSkills = useCallback((skills) => setResumeData(prev => ({ ...prev, skills })), []);

  const resumeRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => setToast(null), 4000);
  }, []);

  useEffect(() => {
    let mounted = true;

    const initSession = async () => {
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (mounted) {
        setUser(session?.user ?? null);
        if (session?.user) {
          await loadResume(session.user.id);
        } else {
          setIsAuthModalOpen(true);
        }
        setSessionLoaded(true);
      }
    };

    initSession();

    const { data: { subscription } } = supabaseClient.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setUser(session?.user ?? null);
        if (session?.user) {
          loadResume(session.user.id);
          setIsAuthModalOpen(false);
        } else {
          setResumeData(defaultData);
          setLastSaved(null);
          setIsAuthModalOpen(true);
        }
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const loadResume = async (userId) => {
    try {
      const { data, error } = await supabase
        .from('resumes')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle(); // Use maybeSingle to avoid errors if no resume exists yet
      
      if (data && !error) {
        setResumeData(data.content);
        setTemplate(data.template_name || 'classic');
        setLastSaved(new Date(data.updated_at));
      } else {
        // Reset to default if no data found for this user
        setResumeData(defaultData);
        setLastSaved(null);
      }
    } catch (err) {
      console.error('Failed to load resume:', err);
      setResumeData(defaultData);
    }
  };

  const saveResume = async () => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase
        .from('resumes')
        .upsert({
          user_id: user.id,
          title: resumeData.personal.fullName || 'My Resume',
          template_name: template,
          content: resumeData,
          updated_at: new Date().toISOString(),
        }, { onConflict: 'user_id' });
      
      if (error) throw error;
      setLastSaved(new Date());
      // No saving popup as requested
    } catch (err) {
      console.error('Save failed:', err);
      showToast('Failed to save resume.');
    } finally {
      setSaving(false);
    }
  };

  const logout = () => supabaseClient.auth.signOut();

  const downloadPDF = async () => {
    setDownloading(true);
    showToast('Preparing your PDF...');
    
    // Give time for any pending renders
    setTimeout(async () => {
      const element = document.getElementById('resume-preview');
      const filename = `${resumeData.personal.fullName ? resumeData.personal.fullName.replace(/\s+/g, '_') : 'resume'}.pdf`;

      // Optimized options for high-quality, non-blank PDFs
      const opt = {
        margin: [0, 0],
        filename: filename,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
          scale: 2, 
          useCORS: true, 
          letterRendering: false, // Disabling this often fixes blank page issues
          logging: false,
          scrollY: 0, 
          windowWidth: document.documentElement.offsetWidth,
          onclone: (clonedDoc) => {
            // Ensure the preview element is visible and has a white background in the clone
            const preview = clonedDoc.getElementById('resume-preview');
            if (preview) {
              preview.style.display = 'block';
              preview.style.background = 'white';
            }
            // Force fonts to be visible
            const style = clonedDoc.createElement('style');
            style.innerHTML = `* { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }`;
            clonedDoc.head.appendChild(style);
          }
        },
        jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
      };

      try {
        const exporter = html2pdf().set(opt).from(element);
        
        // Save locally first
        await exporter.save();
        
        // If user is logged in, upload to Supabase
        if (user) {
          try {
            const pdfBlob = await exporter.output('blob');
            const filePath = `resumes/${user.id}/${Date.now()}_${filename}`;

            const { error: uploadError } = await supabaseClient.storage
              .from('pdfs')
              .upload(filePath, pdfBlob);

            if (uploadError) throw uploadError;

            await supabase
              .from('generated_pdfs')
              .insert({
                user_id: user.id,
                file_path: filePath,
                filename: filename
              });
          } catch (cloudErr) {
            console.error('Cloud save failed:', cloudErr);
          }
        }
        
        showToast('PDF downloaded successfully!');
      } catch (err) {
        console.error('PDF Error:', err);
        showToast('Failed to generate PDF. Please try again.');
      } finally {
        setDownloading(false);
      }
    }, 500); // Increased delay to ensure rendering is complete
  };

  return (
    <div className="min-h-screen bg-surface-950 font-sans">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface-950/80 backdrop-blur-xl border-b border-slate-800/50">
        <div className="max-w-[1440px] mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <div>
              <h1 className="text-xl font-bold font-display text-white">Resume<span className="text-brand-400">Forge</span></h1>
              {lastSaved && <p className="text-[10px] text-slate-500">Saved at {lastSaved.toLocaleTimeString()}</p>}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Cloud Sync Active</span>
            </div>

            {user ? (
              <div className="flex items-center gap-3">
                <button 
                  onClick={saveResume} 
                  disabled={saving}
                  className="px-4 py-2 bg-brand-600/10 hover:bg-brand-600/20 text-brand-400 text-sm font-semibold rounded-xl border border-brand-500/20 transition-all flex items-center gap-2"
                >
                  {saving ? 'Saving...' : 'Save Now'}
                </button>
                <div className="h-8 w-px bg-slate-800 mx-1"></div>
                <div className="flex items-center gap-3">
                  <div className="hidden sm:block text-right">
                    <p className="text-xs font-semibold text-slate-200 truncate max-w-[120px]">{user.email}</p>
                    <button onClick={logout} className="text-[10px] text-slate-500 hover:text-brand-400 transition-colors">Sign Out</button>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white border border-white/10 shadow-lg">
                    {user.email[0].toUpperCase()}
                  </div>
                </div>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="px-5 py-2.5 bg-brand-600 hover:bg-brand-500 text-white text-sm font-semibold rounded-xl transition-all shadow-lg shadow-brand-500/20"
              >
                Login / Sign Up
              </button>
            )}
          </div>
        </div>
      </header>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onAuthSuccess={(u) => setUser(u)} 
        showToast={showToast}
        requireLogin={!user}
      />

      {/* Two-column layout */}
      <main className="max-w-[1440px] mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          {/* Left: Form */}
          <div className="space-y-5 animate-fade-in-up order-2 lg:order-1 print-hidden">
            <PersonalInfoForm data={resumeData.personal} onChange={updatePersonal} user={user} />
            <EducationForm items={resumeData.education} onChange={updateEducation} />
            <ExperienceForm items={resumeData.experience} onChange={updateExperience} />
            <SkillsForm items={resumeData.skills} onChange={updateSkills} />
          </div>

          {/* Right: Live Preview */}
          <div className="lg:sticky lg:top-24 animate-fade-in-up order-1 lg:order-2" style={{ animationDelay: '0.15s' }}>
            <div className="mb-3 flex items-center justify-between print-hidden">
              <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Live Preview</span>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></span>
                  <span className="text-xs text-emerald-400">Auto-updating</span>
                </div>
                <button
                  onClick={downloadPDF}
                  disabled={downloading}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-600 hover:bg-brand-500 disabled:bg-slate-700 disabled:text-slate-500 text-white text-xs font-medium rounded-lg transition-all duration-200 shadow-md shadow-brand-500/20 hover:shadow-brand-500/30"
                >
                  {downloading ? (
                    <><svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg> Generating...</>
                  ) : (
                    <><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg> Download PDF</>
                  )}
                </button>
              </div>
            </div>
            <div className="mb-4 print-hidden">
              <TemplatePicker selected={template} onSelect={setTemplate} />
            </div>
            <div className="glow-effect rounded-xl overflow-hidden">
              <div id="resume-preview" ref={resumeRef} className="bg-white">
                <ResumePreview data={resumeData} template={template} />
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 mt-16 print-hidden">
        <div className="max-w-[1440px] mx-auto px-6 py-6 flex items-center justify-center gap-2 text-slate-500">
          <div className="w-5 h-5 bg-gradient-to-br from-brand-500 to-brand-700 rounded flex items-center justify-center shadow-lg">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
          </div>
          <span className="font-bold font-display tracking-wide text-xs">ResumeForge</span>
        </div>
      </footer>

      {/* Minimalist Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 animate-fade-in-up" style={{ zIndex: 9999 }}>
          <div className="bg-white text-slate-800 px-6 py-4 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)] text-sm border border-slate-100 flex items-center gap-3 font-semibold tracking-wide">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]"></div>
            {toast}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Render ───
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
