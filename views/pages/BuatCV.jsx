import React, { useState, useEffect } from 'react';

const INITIAL_DATA = {
  personal: {
    name: '',
    role: '',
    email: '',
    phone: '',
    location: '',
    portfolio: '',
    summary: '',
  },
  experiences: [
    { id: 1, company: '', position: '', period: '', description: '' }
  ],
  education: [
    { id: 1, school: '', degree: '', year: '' }
  ],
  skills: '',
};

const ACCENT_THEMES = [
  { name: 'Slate', bg: 'bg-slate-900', text: 'text-slate-900', border: 'border-slate-900', dot: 'bg-slate-900' },
  { name: 'Teal', bg: 'bg-teal-700', text: 'text-teal-700', border: 'border-teal-700', dot: 'bg-teal-700' },
  { name: 'Blue', bg: 'bg-blue-700', text: 'text-blue-700', border: 'border-blue-700', dot: 'bg-blue-700' },
  { name: 'Indigo', bg: 'bg-indigo-700', text: 'text-indigo-700', border: 'border-indigo-700', dot: 'bg-indigo-700' },
  { name: 'Emerald', bg: 'bg-emerald-800', text: 'text-emerald-800', border: 'border-emerald-800', dot: 'bg-emerald-800' },
];

export default function BuatCV() {
  const [cvData, setCvData] = useState(() => {
    const saved = localStorage.getItem('auto_cv_data_v2');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });

  const [template, setTemplate] = useState('ats');
  const [themeIndex, setThemeIndex] = useState(0);
  const activeTheme = ACCENT_THEMES[themeIndex];

  useEffect(() => {
    localStorage.setItem('auto_cv_data_v2', JSON.stringify(cvData));
  }, [cvData]);

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setCvData((prev) => ({
      ...prev,
      personal: { ...prev.personal, [name]: value },
    }));
  };

  const handleExpChange = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  const addExperience = () => {
    setCvData((prev) => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        { id: Date.now(), company: '', position: '', period: '', description: '' },
      ],
    }));
  };

  const removeExperience = (id) => {
    if (cvData.experiences.length === 1) return;
    setCvData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((exp) => exp.id !== id),
    }));
  };

  const handleEduChange = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  const addEducation = () => {
    setCvData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        { id: Date.now(), school: '', degree: '', year: '' },
      ],
    }));
  };

  const removeEducation = (id) => {
    if (cvData.education.length === 1) return;
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const handleReset = () => {
    if (window.confirm('Kosongkan semua isian form?')) {
      setCvData(INITIAL_DATA);
    }
  };

  const skillList = cvData.skills
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s !== '');

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-800 pt-6 pb-16 print:min-h-0 print:bg-white print:p-0 print:m-0">
      <style>{`
        @media print {
          @page {
            size: A4 portrait;
            margin: 12mm;
          }
          html, body {
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }
          body * {
            visibility: hidden;
          }
          #cv-print-area, #cv-print-area * {
            visibility: visible;
          }
          #cv-print-area {
            position: static !important;
            width: 100% !important;
            max-width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
          }
        }
      `}</style>

      <div className="print:hidden max-w-[1440px] mx-auto px-4 lg:px-6 mb-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/80 rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <h1 className="text-lg font-bold text-slate-900">AutoCV Generator</h1>
            <p className="text-xs text-slate-500">Isi formulir di kiri, pratinjau A4 otomatis di kanan, lalu unduh sebagai PDF.</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleReset}
              className="px-3.5 py-2 text-xs font-medium bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-xl transition cursor-pointer"
            >
              Reset Form
            </button>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-sm transition cursor-pointer"
            >
              Download PDF
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 px-4 lg:px-6 print:block print:p-0 print:m-0 print:max-w-none">
        <section className="print:hidden lg:col-span-5 space-y-6 h-fit">
          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Tampilan Template
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <button
                onClick={() => setTemplate('ats')}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  template === 'ats'
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-semibold text-sm text-slate-900">Klasik ATS</div>
                <div className="text-xs text-slate-500">1 Kolom, bersih, standar HRD</div>
              </button>
              <button
                onClick={() => setTemplate('modern')}
                className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                  template === 'modern'
                    ? 'border-slate-900 bg-slate-50 ring-1 ring-slate-900'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="font-semibold text-sm text-slate-900">Modern Aksen</div>
                <div className="text-xs text-slate-500">Header tegas dengan warna aksen</div>
              </button>
            </div>

            {template === 'modern' && (
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-600">Warna Aksen:</span>
                {ACCENT_THEMES.map((item, index) => (
                  <button
                    key={item.name}
                    onClick={() => setThemeIndex(index)}
                    title={item.name}
                    className={`w-6 h-6 rounded-full transition-transform cursor-pointer ${item.dot} ${
                      themeIndex === index ? 'scale-125 ring-2 ring-offset-2 ring-slate-400' : ''
                    }`}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              1. Data Pribadi
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  name="name"
                  value={cvData.personal.name}
                  onChange={handlePersonalChange}
                  placeholder="Nama lengkap"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Posisi / Role</label>
                <input
                  type="text"
                  name="role"
                  value={cvData.personal.role}
                  onChange={handlePersonalChange}
                  placeholder="Posisi yang dilamar"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={cvData.personal.email}
                  onChange={handlePersonalChange}
                  placeholder="nama@email.com"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">No. WhatsApp / HP</label>
                <input
                  type="text"
                  name="phone"
                  value={cvData.personal.phone}
                  onChange={handlePersonalChange}
                  placeholder="Nomor telepon"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Domisili (Kota)</label>
                <input
                  type="text"
                  name="location"
                  value={cvData.personal.location}
                  onChange={handlePersonalChange}
                  placeholder="Kota, Negara"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">Link Portofolio / LinkedIn</label>
                <input
                  type="text"
                  name="portfolio"
                  value={cvData.personal.portfolio}
                  onChange={handlePersonalChange}
                  placeholder="Link portofolio atau LinkedIn"
                  className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Ringkasan Profil (Summary)</label>
              <textarea
                name="summary"
                rows="3"
                value={cvData.personal.summary}
                onChange={handlePersonalChange}
                placeholder="Ringkasan singkat profil dan keahlian..."
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-base font-bold text-slate-900">2. Pengalaman Kerja / Proyek</h2>
              <button
                onClick={addExperience}
                className="text-xs font-semibold px-2.5 py-1 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition cursor-pointer"
              >
                + Tambah
              </button>
            </div>

            {cvData.experiences.map((exp, index) => (
              <div key={exp.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">Pengalaman #{index + 1}</span>
                  {cvData.experiences.length > 1 && (
                    <button
                      onClick={() => removeExperience(exp.id)}
                      className="text-xs text-rose-500 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => handleExpChange(exp.id, 'position', e.target.value)}
                    placeholder="Posisi / Jabatan"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExpChange(exp.id, 'company', e.target.value)}
                    placeholder="Nama Perusahaan / Proyek"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
                <input
                  type="text"
                  value={exp.period}
                  onChange={(e) => handleExpChange(exp.id, 'period', e.target.value)}
                  placeholder="Periode (mis. Jan 2024 - Des 2025)"
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
                <textarea
                  rows="2"
                  value={exp.description}
                  onChange={(e) => handleExpChange(exp.id, 'description', e.target.value)}
                  placeholder="Deskripsi tugas dan pencapaian..."
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h2 className="text-base font-bold text-slate-900">3. Pendidikan</h2>
              <button
                onClick={addEducation}
                className="text-xs font-semibold px-2.5 py-1 bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition cursor-pointer"
              >
                + Tambah
              </button>
            </div>

            {cvData.education.map((edu, index) => (
              <div key={edu.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 space-y-2.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">Pendidikan #{index + 1}</span>
                  {cvData.education.length > 1 && (
                    <button
                      onClick={() => removeEducation(edu.id)}
                      className="text-xs text-rose-500 hover:underline cursor-pointer"
                    >
                      Hapus
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={edu.school}
                  onChange={(e) => handleEduChange(edu.id, 'school', e.target.value)}
                  placeholder="Nama Universitas / Sekolah"
                  className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleEduChange(edu.id, 'degree', e.target.value)}
                    placeholder="Jurusan / Gelar"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => handleEduChange(edu.id, 'year', e.target.value)}
                    placeholder="Tahun (mis. 2023 - 2027)"
                    className="w-full px-3 py-1.5 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200/80 space-y-2">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-2">
              4. Keahlian (Skills)
            </h2>
            <p className="text-xs text-slate-500">Pisahkan setiap keahlian dengan tanda koma (,)</p>
            <textarea
              rows="2"
              value={cvData.skills}
              onChange={(e) => setCvData({ ...cvData, skills: e.target.value })}
              placeholder="Pisahkan keahlian dengan koma (,)"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-slate-900"
            />
          </div>
        </section>

        <section className="lg:col-span-7 flex justify-center overflow-x-auto pb-10 print:block print:p-0 print:m-0 print:overflow-visible">
          <div
            id="cv-print-area"
            className={`w-[210mm] min-h-[297mm] bg-white shadow-xl text-slate-900 shrink-0 transition-all print:shadow-none print:w-full print:min-h-0 print:h-auto ${
              template === 'ats' ? 'py-[14mm] px-[18mm] print:p-[6mm]' : 'p-0 print:p-[4mm]'
            }`}
          >
            {template === 'ats' ? (
              <div className="border-b-2 border-slate-900 pb-3 mb-4 print:break-inside-avoid">
                <h1 className="text-2xl font-bold uppercase tracking-wide text-slate-900">
                  {cvData.personal.name || 'NAMA LENGKAP'}
                </h1>
                {cvData.personal.role && (
                  <p className="text-sm font-semibold text-slate-700 mt-0.5">{cvData.personal.role}</p>
                )}
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-600 mt-1.5">
                  {cvData.personal.location && <span>{cvData.personal.location}</span>}
                  {cvData.personal.phone && <span>• {cvData.personal.phone}</span>}
                  {cvData.personal.email && <span>• {cvData.personal.email}</span>}
                  {cvData.personal.portfolio && <span>• {cvData.personal.portfolio}</span>}
                </div>
              </div>
            ) : (
              <div className={`${activeTheme.bg} text-white px-9 py-6 mb-4 rounded-t-lg print:break-inside-avoid print:[-webkit-print-color-adjust:exact] print:[print-color-adjust:exact]`}>
                <h1 className="text-2xl font-bold tracking-tight">
                  {cvData.personal.name || 'NAMA LENGKAP'}
                </h1>
                {cvData.personal.role && (
                  <p className="text-sm font-medium text-white/90 mt-0.5">{cvData.personal.role}</p>
                )}
                <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-white/80 mt-2.5 pt-2.5 border-t border-white/20">
                  {cvData.personal.location && <span>{cvData.personal.location}</span>}
                  {cvData.personal.phone && <span>| {cvData.personal.phone}</span>}
                  {cvData.personal.email && <span>| {cvData.personal.email}</span>}
                  {cvData.personal.portfolio && <span>| {cvData.personal.portfolio}</span>}
                </div>
              </div>
            )}

            <div className={template === 'modern' ? 'px-9 pb-6 print:px-4 print:pb-4' : ''}>
              {cvData.personal.summary && (
                <div className="mb-3.5 print:break-inside-avoid">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-1.5 ${
                      template === 'modern'
                        ? `${activeTheme.text} ${activeTheme.border}`
                        : 'text-slate-900 border-slate-300'
                    }`}
                  >
                    Ringkasan Profesional
                  </h3>
                  <p className="text-xs leading-snug text-slate-700 text-justify">
                    {cvData.personal.summary}
                  </p>
                </div>
              )}

              {cvData.experiences.some((e) => e.company || e.position) && (
                <div className="mb-3.5">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 print:break-inside-avoid ${
                      template === 'modern'
                        ? `${activeTheme.text} ${activeTheme.border}`
                        : 'text-slate-900 border-slate-300'
                    }`}
                  >
                    Pengalaman Kerja & Proyek
                  </h3>
                  <div className="space-y-2.5">
                    {cvData.experiences.map((exp) =>
                      exp.company || exp.position ? (
                        <div key={exp.id} className="print:break-inside-avoid">
                          <div className="flex justify-between items-baseline">
                            <h4 className="text-sm font-bold text-slate-900">{exp.position}</h4>
                            <span className="text-xs font-medium text-slate-500">{exp.period}</span>
                          </div>
                          <div className="text-xs font-semibold text-slate-700 mb-0.5">
                            {exp.company}
                          </div>
                          {exp.description && (
                            <p className="text-xs leading-snug text-slate-600 whitespace-pre-line">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              )}

              {cvData.education.some((e) => e.school || e.degree) && (
                <div className="mb-3.5">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 print:break-inside-avoid ${
                      template === 'modern'
                        ? `${activeTheme.text} ${activeTheme.border}`
                        : 'text-slate-900 border-slate-300'
                    }`}
                  >
                    Pendidikan
                  </h3>
                  <div className="space-y-2">
                    {cvData.education.map((edu) =>
                      edu.school || edu.degree ? (
                        <div key={edu.id} className="flex justify-between items-baseline print:break-inside-avoid">
                          <div>
                            <h4 className="text-sm font-bold text-slate-900">{edu.school}</h4>
                            <p className="text-xs text-slate-700">{edu.degree}</p>
                          </div>
                          <span className="text-xs font-medium text-slate-500">{edu.year}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                </div>
              )}

              {skillList.length > 0 && (
                <div className="print:break-inside-avoid">
                  <h3
                    className={`text-xs font-bold uppercase tracking-wider border-b pb-1 mb-2 ${
                      template === 'modern'
                        ? `${activeTheme.text} ${activeTheme.border}`
                        : 'text-slate-900 border-slate-300'
                    }`}
                  >
                    Keahlian (Skills)
                  </h3>
                  {template === 'ats' ? (
                    <p className="text-xs text-slate-700 leading-snug">
                      {skillList.join(' • ')}
                    </p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {skillList.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-slate-100 text-slate-800 border border-slate-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}