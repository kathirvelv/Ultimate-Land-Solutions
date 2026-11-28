import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  FileText, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Send, 
  FileCheck2, 
  FileCode, 
  Calendar, 
  Trash2, 
  AlertCircle,
  HelpCircle,
  Check,
  Building2,
  HardHat,
  Compass,
  Trees,
  Droplet,
  Hammer
} from 'lucide-react';
import TrustRibbon from '../components/TrustRibbon';
import { COMPANY_INFO, SERVICE_AREAS } from '../data/content';

export default function RequestBidPage() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [dragActive, setDragActive] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Project Type & Scope
    projectTypes: ['Commercial Pad Grading'],
    acreage: '3 - 5 Acres',
    customAcreage: '',
    scopeDescription: '',

    // Step 2: Location & Timeline
    projectLocation: '',
    city: 'Smithfield',
    desiredStartDate: '',
    timelineRestrictions: 'Normal Schedule (Within 2-4 Weeks)',

    // Step 3: Contact & Business Details
    contactName: '',
    businessName: '',
    phoneNumber: '',
    emailAddress: '',
    contractorRole: 'General Contractor (GC)',
    rfpReference: '',

    // Step 4: Notes
    additionalNotes: ''
  });

  const projectTypeOptions = [
    { id: 'Commercial Pad Grading', label: 'Commercial Pad Grading', icon: Compass, desc: 'Laser-guided foundation pads, curb cuts & parking' },
    { id: 'Residential Lot Clearing', label: 'Residential Lot Clearing', icon: Trees, desc: 'Underbrush mulching, forestry stump removal & grubbing' },
    { id: 'Pond Excavation', label: 'Pond Excavation', icon: Droplet, desc: 'Stormwater retention basins, farm ponds & cleanouts' },
    { id: 'Demolition', label: 'Demolition', icon: Hammer, desc: 'Concrete slabs, structures, pavement & debris haul-away' },
    { id: 'Other Earthwork', label: 'Other Earthwork', icon: HardHat, desc: 'Road cuts, culvert installations, swales & balance cuts' },
  ];

  const acreageOptions = [
    'Under 1 Acre',
    '1 - 2 Acres',
    '3 - 5 Acres',
    '6 - 10 Acres',
    '10 - 25 Acres',
    '25+ Acres (Subdivision / Commercial)'
  ];

  const timelineOptions = [
    'Immediate / Emergency (Under 7 Days)',
    'Soon (1 - 2 Weeks)',
    'Normal Schedule (Within 2-4 Weeks)',
    'Future Project / Tender Bidding (1-3 Months)'
  ];

  const handleTypeToggle = (typeId) => {
    setFormData((prev) => {
      const exists = prev.projectTypes.includes(typeId);
      if (exists) {
        if (prev.projectTypes.length === 1) return prev; // Keep at least one
        return { ...prev, projectTypes: prev.projectTypes.filter((t) => t !== typeId) };
      } else {
        return { ...prev, projectTypes: [...prev.projectTypes, typeId] };
      }
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const formatted = files.map((f) => ({
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: f.type || 'application/pdf'
      }));
      setUploadedFiles((prev) => [...prev, ...formatted]);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files);
      const formatted = files.map((f) => ({
        name: f.name,
        size: (f.size / (1024 * 1024)).toFixed(2) + ' MB',
        type: f.type || 'application/pdf'
      }));
      setUploadedFiles((prev) => [...prev, ...formatted]);
    }
  };

  const removeFile = (index) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* PAGE HEADER / INTRODUCTION (Exact words from Word Document) */}
      <section className="relative py-16 lg:py-24 bg-stone-900 border-b border-stone-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-stone-950 border border-brand-500/30 text-brand-400 text-xs font-bold uppercase tracking-widest mb-4">
            <ShieldCheck className="w-4 h-4 text-brand-500" />
            <span>Fast Turnaround Vendor Portal</span>
          </div>

          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-white tracking-tight max-w-4xl">
            Secure a Fast, Verifiable Project Estimate
          </h1>

          <p className="mt-4 text-lg sm:text-xl text-stone-300 max-w-3xl leading-relaxed">
            Submit your project scope below. For commercial GCs, our credential and compliance documentation is ready for rapid procurement approval.
          </p>
        </div>
      </section>

      {/* TRUST RIBBON */}
      <TrustRibbon />

      {/* MAIN CONTENT AREA: FORM + VENDOR CHECK SIDEBAR */}
      <section className="py-16 lg:py-24 bg-stone-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* LEFT / CENTER: MULTI-STEP BID INQUIRY FORM (8 Cols) */}
            <div className="lg:col-span-8 bg-stone-900 border border-stone-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl">
              
              {!submitted ? (
                <div>
                  {/* Step Progress Header */}
                  <div className="mb-8 pb-6 border-b border-stone-800">
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-stone-400 mb-3">
                      <span>Step {step} of 4</span>
                      <span className="text-brand-400">
                        {step === 1 && 'Project Type & Acreage'}
                        {step === 2 && 'Location & Timelines'}
                        {step === 3 && 'Contact & GC Credentials'}
                        {step === 4 && 'Blueprints & Submission'}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-2 bg-stone-950 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-500 transition-all duration-300 rounded-full"
                        style={{ width: `${(step / 4) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Form Container */}
                  <form onSubmit={step === 4 ? handleSubmit : (e) => { e.preventDefault(); setStep((s) => Math.min(s + 1, 4)); }}>
                    
                    {/* STEP 1: Project Type Selection & Estimated Acreage */}
                    {step === 1 && (
                      <div className="space-y-6 animate-fadeIn">
                        <div>
                          <h2 className="font-heading font-bold text-2xl text-white">
                            Select Project Type(s)
                          </h2>
                          <p className="text-sm text-stone-400 mt-1">
                            Choose all categories that apply to your Johnston County site scope.
                          </p>
                        </div>

                        {/* Project Type Checkboxes / Cards (Matches document) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {projectTypeOptions.map((opt) => {
                            const isSelected = formData.projectTypes.includes(opt.id);
                            const IconC = opt.icon;
                            return (
                              <button
                                type="button"
                                key={opt.id}
                                onClick={() => handleTypeToggle(opt.id)}
                                className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3.5 ${
                                  isSelected
                                    ? 'bg-brand-500/10 border-brand-500 shadow-sm'
                                    : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                                }`}
                              >
                                <div className={`p-2 rounded-lg flex-shrink-0 ${isSelected ? 'bg-brand-500 text-stone-950' : 'bg-stone-800 text-stone-400'}`}>
                                  <IconC className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center justify-between">
                                    <span className="font-heading font-bold text-sm text-white uppercase tracking-wider">
                                      {opt.label}
                                    </span>
                                    {isSelected && <Check className="w-4 h-4 text-brand-400" />}
                                  </div>
                                  <p className="text-xs text-stone-400 mt-0.5">
                                    {opt.desc}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>

                        {/* Estimated Total Acreage / Scope Size */}
                        <div className="pt-4 border-t border-stone-800">
                          <label className="block font-heading font-bold text-sm uppercase tracking-wider text-white mb-2">
                            Estimated Total Acreage / Scope Size
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {acreageOptions.map((opt) => (
                              <button
                                type="button"
                                key={opt}
                                onClick={() => setFormData({ ...formData, acreage: opt })}
                                className={`py-2.5 px-3 rounded-lg text-xs font-semibold border text-center transition-all ${
                                  formData.acreage === opt
                                    ? 'bg-brand-500 text-stone-950 font-bold border-brand-500 shadow'
                                    : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700'
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Scope Outline */}
                        <div>
                          <label className="block text-xs uppercase font-bold tracking-wider text-stone-400 mb-1.5">
                            Brief Scope Summary (Optional)
                          </label>
                          <textarea
                            rows={3}
                            name="scopeDescription"
                            value={formData.scopeDescription}
                            onChange={handleInputChange}
                            placeholder="e.g. Cleared 5 acres of timber, laser-grade 20,000 sq ft commercial pad, balance site dirt, install temporary construction driveway."
                            className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                          />
                        </div>

                        {/* Step 1 Actions */}
                        <div className="pt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="px-6 py-3 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-md flex items-center gap-2 transition-all"
                          >
                            <span>Next: Location &amp; Dates</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 2: Project Location & Desired Timeline */}
                    {step === 2 && (
                      <div className="space-y-6 animate-fadeIn">
                        <div>
                          <h2 className="font-heading font-bold text-2xl text-white">
                            Project Location &amp; Schedule
                          </h2>
                          <p className="text-sm text-stone-400 mt-1">
                            Specify the jobsite location in Johnston County or adjacent Triangle regions.
                          </p>
                        </div>

                        {/* Project Address */}
                        <div>
                          <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                            Project Location / Address *
                          </label>
                          <div className="relative">
                            <MapPin className="w-4 h-4 text-brand-500 absolute left-3.5 top-3.5" />
                            <input
                              type="text"
                              required
                              name="projectLocation"
                              value={formData.projectLocation}
                              onChange={handleInputChange}
                              placeholder="Street Address, Parcel ID, or Intersection (e.g. Hwy 70 & Brightleaf Blvd)"
                              className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-10 pr-3.5 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                            />
                          </div>
                        </div>

                        {/* City / Town in Johnston County */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Municipality / City *
                            </label>
                            <select
                              name="city"
                              value={formData.city}
                              onChange={handleInputChange}
                              className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white focus:outline-none focus:border-brand-500"
                            >
                              {SERVICE_AREAS.map((a) => (
                                <option key={a.name} value={a.name}>
                                  {a.name}, NC ({a.zip})
                                </option>
                              ))}
                              <option value="Other Johnston County">Other Johnston County Region</option>
                              <option value="Adjacent County">Adjacent County (Wake, Harnett, Wayne, Wilson)</option>
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Desired Start Date
                            </label>
                            <input
                              type="date"
                              name="desiredStartDate"
                              value={formData.desiredStartDate}
                              onChange={handleInputChange}
                              className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white focus:outline-none focus:border-brand-500"
                            />
                          </div>
                        </div>

                        {/* Desired Start Date & Timeline Restrictions */}
                        <div>
                          <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-2">
                            Timeline Restrictions &amp; Urgency
                          </label>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {timelineOptions.map((timeOpt) => (
                              <button
                                type="button"
                                key={timeOpt}
                                onClick={() => setFormData({ ...formData, timelineRestrictions: timeOpt })}
                                className={`p-3 rounded-lg text-xs font-medium border text-left flex items-center justify-between transition-all ${
                                  formData.timelineRestrictions === timeOpt
                                    ? 'bg-brand-500/10 border-brand-500 text-white font-bold'
                                    : 'bg-stone-950/70 border-stone-800 text-stone-300 hover:border-stone-700'
                                }`}
                              >
                                <span>{timeOpt}</span>
                                {formData.timelineRestrictions === timeOpt && (
                                  <Check className="w-4 h-4 text-brand-400" />
                                )}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Step 2 Actions */}
                        <div className="pt-4 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="px-5 py-2.5 rounded-md text-xs font-bold text-stone-300 hover:text-white bg-stone-800 border border-stone-700 flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setStep(3)}
                            className="px-6 py-3 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-md flex items-center gap-2 transition-all"
                          >
                            <span>Next: Contact Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 3: Contact Name & Business Name & Credentials */}
                    {step === 3 && (
                      <div className="space-y-6 animate-fadeIn">
                        <div>
                          <h2 className="font-heading font-bold text-2xl text-white">
                            Contact &amp; Business Information
                          </h2>
                          <p className="text-sm text-stone-400 mt-1">
                            We will send the formal written estimate and vendor credential package here.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Contact Name */}
                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Contact Name *
                            </label>
                            <input
                              type="text"
                              required
                              name="contactName"
                              value={formData.contactName}
                              onChange={handleInputChange}
                              placeholder="Full Name (e.g. John Miller)"
                              className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                            />
                          </div>

                          {/* Business Name */}
                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Business Name / Organization
                            </label>
                            <input
                              type="text"
                              name="businessName"
                              value={formData.businessName}
                              onChange={handleInputChange}
                              placeholder="e.g. Apex Commercial Builders LLC"
                              className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                            />
                          </div>

                          {/* Phone Number */}
                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Phone Number *
                            </label>
                            <div className="relative">
                              <Phone className="w-4 h-4 text-brand-500 absolute left-3.5 top-3.5" />
                              <input
                                type="tel"
                                required
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleInputChange}
                                placeholder="(910) 000-0000"
                                className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-10 pr-3.5 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                              />
                            </div>
                          </div>

                          {/* Email Address */}
                          <div>
                            <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                              Email Address *
                            </label>
                            <div className="relative">
                              <Mail className="w-4 h-4 text-brand-500 absolute left-3.5 top-3.5" />
                              <input
                                type="email"
                                required
                                name="emailAddress"
                                value={formData.emailAddress}
                                onChange={handleInputChange}
                                placeholder="name@company.com"
                                className="w-full bg-stone-950 border border-stone-800 rounded-lg pl-10 pr-3.5 py-3 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Client Classification */}
                        <div>
                          <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                            You Are A:
                          </label>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {['General Contractor (GC)', 'Property Developer', 'Residential Owner', 'Commercial Entity'].map((role) => (
                              <button
                                type="button"
                                key={role}
                                onClick={() => setFormData({ ...formData, contractorRole: role })}
                                className={`py-2 px-3 rounded-lg text-xs font-semibold border text-center transition-all ${
                                  formData.contractorRole === role
                                    ? 'bg-brand-500 text-stone-950 font-bold border-brand-500 shadow'
                                    : 'bg-stone-950/70 border-stone-800 text-stone-400 hover:text-white'
                                }`}
                              >
                                {role}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Step 3 Actions */}
                        <div className="pt-4 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="px-5 py-2.5 rounded-md text-xs font-bold text-stone-300 hover:text-white bg-stone-800 border border-stone-700 flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setStep(4)}
                            className="px-6 py-3 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-md flex items-center gap-2 transition-all"
                          >
                            <span>Next: Upload Plans &amp; Submit</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* STEP 4: File Upload & Final Review */}
                    {step === 4 && (
                      <div className="space-y-6 animate-fadeIn">
                        <div>
                          <h2 className="font-heading font-bold text-2xl text-white">
                            File Upload &amp; Plan Submission
                          </h2>
                          <p className="text-sm text-stone-400 mt-1">
                            Upload site plans, soil reports, civil blueprints, or surveys for precise earthmoving calculation.
                          </p>
                        </div>

                        {/* File Upload Drop Zone (Matches [Upload Site Plans, Soil Reports, or Blueprints]) */}
                        <div
                          onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                          onDragLeave={() => setDragActive(false)}
                          onDrop={handleDrop}
                          className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all ${
                            dragActive
                              ? 'border-brand-500 bg-brand-500/10'
                              : 'border-stone-700 bg-stone-950/60 hover:border-brand-500/50'
                          }`}
                        >
                          <input
                            type="file"
                            multiple
                            accept=".pdf,.dwg,.jpg,.jpeg,.png,.doc,.docx"
                            onChange={handleFileUpload}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                            <div className="p-3 rounded-full bg-brand-500/10 text-brand-500">
                              <Upload className="w-6 h-6" />
                            </div>
                            <span className="font-heading font-bold text-base text-white">
                              Upload Site Plans, Soil Reports, or Blueprints
                            </span>
                            <p className="text-xs text-stone-400 max-w-sm">
                              Drag and drop your engineering PDF, survey photos, or soil logs here, or <span className="text-brand-400 font-bold underline">browse files</span>.
                            </p>
                            <span className="text-[10px] text-stone-500">
                              PDF, PNG, JPG, DWG up to 50MB
                            </span>
                          </div>
                        </div>

                        {/* Uploaded Files Preview List */}
                        {uploadedFiles.length > 0 && (
                          <div className="space-y-2">
                            <span className="text-xs uppercase font-bold tracking-wider text-stone-400 block">
                              Attached Plans &amp; Documents ({uploadedFiles.length})
                            </span>
                            <div className="space-y-2">
                              {uploadedFiles.map((f, i) => (
                                <div
                                  key={i}
                                  className="flex items-center justify-between p-3 rounded-lg bg-stone-950 border border-stone-800 text-xs"
                                >
                                  <div className="flex items-center gap-2 text-stone-200 truncate">
                                    <FileCode className="w-4 h-4 text-brand-500 flex-shrink-0" />
                                    <span className="font-medium truncate">{f.name}</span>
                                    <span className="text-stone-500 text-[10px]">({f.size})</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeFile(i)}
                                    className="p-1 text-stone-400 hover:text-red-400 transition-colors"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Additional Notes */}
                        <div>
                          <label className="block text-xs uppercase font-bold tracking-wider text-stone-300 mb-1.5">
                            Additional Tender or Access Notes
                          </label>
                          <textarea
                            rows={2}
                            name="additionalNotes"
                            value={formData.additionalNotes}
                            onChange={handleInputChange}
                            placeholder="Any gate codes, geotechnical firm specifications, or RFP deadline dates..."
                            className="w-full bg-stone-950 border border-stone-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-stone-600 focus:outline-none focus:border-brand-500"
                          />
                        </div>

                        {/* Compliance Notice */}
                        <div className="p-3.5 rounded-lg bg-stone-950 border border-stone-800 flex items-start gap-3 text-xs text-stone-400">
                          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <p>
                            By submitting, your RFP is immediately queued with our Smithfield estimating desk. You will receive an email confirmation and direct superintendent phone call within 24 to 48 hours.
                          </p>
                        </div>

                        {/* Step 4 Actions */}
                        <div className="pt-4 flex items-center justify-between">
                          <button
                            type="button"
                            onClick={() => setStep(3)}
                            className="px-5 py-2.5 rounded-md text-xs font-bold text-stone-300 hover:text-white bg-stone-800 border border-stone-700 flex items-center gap-1.5"
                          >
                            <ArrowLeft className="w-4 h-4" />
                            <span>Back</span>
                          </button>
                          <button
                            type="submit"
                            className="px-8 py-3.5 rounded-md font-bold text-sm uppercase tracking-wider bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-glow-brand flex items-center gap-2 transition-all"
                          >
                            <Send className="w-4 h-4" />
                            <span>Submit Project Bid Request</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </form>
                </div>
              ) : (
                /* SUCCESS SUBMISSION STATE */
                <div className="py-8 text-center space-y-6 animate-fadeIn">
                  <div className="w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto shadow-xl">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>

                  <div className="space-y-2">
                    <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                      Bid Request Transmitted Successfully
                    </span>
                    <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-white">
                      Thank You, {formData.contactName || 'Partner'}!
                    </h2>
                    <p className="text-stone-300 text-sm max-w-lg mx-auto">
                      Your project inquiry for <span className="text-brand-400 font-bold">{formData.projectLocation || 'Johnston County'}</span> has been assigned to our chief earthwork estimator.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-stone-950 rounded-xl p-5 border border-stone-800 text-left text-xs max-w-md mx-auto space-y-2">
                    <div className="flex justify-between border-b border-stone-800/80 pb-2">
                      <span className="text-stone-400">Services Requested:</span>
                      <span className="text-white font-bold">{formData.projectTypes.join(', ')}</span>
                    </div>
                    <div className="flex justify-between border-b border-stone-800/80 pb-2">
                      <span className="text-stone-400">Scope / Acreage:</span>
                      <span className="text-white font-bold">{formData.acreage}</span>
                    </div>
                    <div className="flex justify-between border-b border-stone-800/80 pb-2">
                      <span className="text-stone-400">Target Timeline:</span>
                      <span className="text-white font-bold">{formData.timelineRestrictions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Estimate SLA:</span>
                      <span className="text-brand-400 font-bold">24 – 48 Hours Guaranteed</span>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={`tel:${COMPANY_INFO.phoneRaw}`}
                      className="w-full sm:w-auto px-6 py-3 rounded-md font-bold text-sm bg-brand-500 hover:bg-brand-400 text-stone-950 flex items-center justify-center gap-2"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Now: {COMPANY_INFO.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => { setSubmitted(false); setStep(1); }}
                      className="w-full sm:w-auto px-6 py-3 rounded-md font-bold text-sm bg-stone-800 hover:bg-stone-750 text-stone-200 border border-stone-700"
                    >
                      Submit Another Scope
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR: DIRECT SUPPORT & VENDOR CHECK CONTACT (4 Cols) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Direct Support & Vendor Check Contact (Exact words from Word Document) */}
              <div className="bg-gradient-to-br from-stone-900 to-stone-950 rounded-2xl border border-stone-800 p-6 sm:p-7 shadow-xl space-y-5">
                <div className="border-b border-stone-800 pb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-500">
                    Direct Support &amp; Vendor Check Contact
                  </span>
                  <h3 className="font-heading font-bold text-xl text-white mt-1">
                    Need Rapid Response for an Active Tender?
                  </h3>
                </div>

                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                  Need a rapid response for an active tender? Call our team directly at <a href={`tel:${COMPANY_INFO.phoneRaw}`} className="text-brand-400 font-bold hover:underline">(910) 631-8460</a> or email our bidding office for formal vendor packages.
                </p>

                {/* Direct Action Buttons */}
                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${COMPANY_INFO.phoneRaw}`}
                    className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-md font-bold text-sm bg-brand-500 hover:bg-brand-400 text-stone-950 shadow-glow-brand transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call (910) 631-8460</span>
                  </a>

                  <a
                    href={`mailto:${COMPANY_INFO.email}?subject=Contractor%20Vendor%20Package%20Request`}
                    className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-md font-bold text-sm bg-stone-800 hover:bg-stone-750 text-white border border-stone-700 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-brand-400" />
                    <span>Email Bidding Office</span>
                  </a>
                </div>

                {/* GC Procurement Verification Card */}
                <div className="pt-4 border-t border-stone-800/80 space-y-3">
                  <span className="text-xs uppercase font-extrabold text-stone-400 tracking-wider block">
                    Vendor Check &amp; Compliance Files:
                  </span>
                  
                  <div className="space-y-2 text-xs text-stone-300">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>North Carolina Licensed Earthmoving Contractor</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Commercial General Liability &amp; Fleet Insured</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>W-9 &amp; Custom COI Turnaround (24 hrs)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Certified Equipment Operators</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Operating Hours & Dispatch Information */}
              <div className="bg-stone-900/60 rounded-xl border border-stone-800 p-5 text-xs text-stone-400 space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Central Yard &amp; Office</span>
                    <span>{COMPANY_INFO.office} (Serving all Johnston County)</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-brand-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Dispatch Hours</span>
                    <span>{COMPANY_INFO.hours}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
