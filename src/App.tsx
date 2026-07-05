/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  Filter, 
  Lock, 
  Unlock, 
  Sliders, 
  ExternalLink, 
  AlertCircle, 
  X, 
  Check,
  Hammer, 
  Compass, 
  Award,
  Clock, 
  FileText,
  Eye,
  Info,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight
} from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ClientsList from "./components/ClientsList";
import { 
  Category, 
  Project, 
  INITIAL_PROJECTS, 
  INITIAL_CLIENTS 
} from "./types";

const getCraftsmanshipDetail = (projectTitle: string, index: number, category: string): string => {
  const lowercaseTitle = projectTitle.toLowerCase();
  if (lowercaseTitle.includes("royal") || lowercaseTitle.includes("horizon")) {
    const details = [
      "A clear illuminated entrance sign designed for strong visibility and a neat finish.",
      "LED lighting installed to provide steady illumination and a professional appearance.",
      "Acrylic spacer details and mounting components chosen for a clean, balanced facade presentation.",
      "Weather-resistant finishing applied to support long-term outdoor use."
    ];
    return details[index % details.length];
  }
  if (lowercaseTitle.includes("pylon") || lowercaseTitle.includes("monument")) {
    const details = [
      "A steel frame structure built for durability and reliable support.",
      "Custom fabricated panels and joints finished for a clean installation.",
      "Internal components arranged to maintain stable performance over time.",
      "Anchoring and structural details completed to suit the site conditions."
    ];
    return details[index % details.length];
  }
  if (lowercaseTitle.includes("smart") || lowercaseTitle.includes("interactive")) {
    const details = [
      "Acrylic panels and fittings selected for a refined visual finish.",
      "Internal framing and mounting details designed to support practical long-term use.",
      "Lighting and display elements coordinated for clear presentation.",
      "A structured finish applied to suit contemporary commercial environments."
    ];
    return details[index % details.length];
  }
  if (lowercaseTitle.includes("stars") || lowercaseTitle.includes("academy")) {
    const details = [
      "Acrylic lightbox work completed for a clean, balanced presentation.",
      "Lighting components chosen for steady illumination and low visual distraction.",
      "A simple finish selected to support a professional interior display.",
      "Mounting details kept tidy to maintain a neat final installation."
    ];
    return details[index % details.length];
  }
  if (lowercaseTitle.includes("elahi") || lowercaseTitle.includes("facade")) {
    const details = [
      "Channel letters and external branding elements finished for durability.",
      "Support and fixing details completed to suit façade installation requirements.",
      "Illumination selected to provide clear visibility without overcomplication.",
      "The overall finish keeps the installation practical and presentable."
    ];
    return details[index % details.length];
  }
  if (lowercaseTitle.includes("energy") || lowercaseTitle.includes("canopy")) {
    const details = [
      "A durable illuminated canopy solution built for visibility and daily use.",
      "Joints and fittings sealed to support outdoor exposure.",
      "Electrical components selected for dependable operation.",
      "The final finish is clean, straightforward, and suited to a commercial setting."
    ];
    return details[index % details.length];
  }

  const fallbacks: Record<string, string[]> = {
    "CREATIVE & STREAMER": [
      "3D profile work completed to match the project brief and site conditions.",
      "Lighting elements installed to provide clear visibility and a steady finish.",
      "Backing and mounting components selected for a tidy, durable installation.",
      "The final result is practical, consistent, and suitable for long-term use."
    ],
    "FABRICATION & EVENTS": [
      "Fabricated support structures built to suit the required form and function.",
      "Finishing details applied for a clean and durable presentation.",
      "Materials and fittings selected with the installation environment in mind.",
      "The completed work is intended to be reliable and easy to maintain."
    ],
    "3D SIGNBOARDS": [
      "Display elements coordinated with a clear and functional layout.",
      "Materials and finishes chosen to support a simple, professional result.",
      "The system is arranged for practical presentation and dependable use.",
      "Installation details are kept straightforward and suitable for the site."
    ]
  };

  const list = fallbacks[category] || fallbacks["CREATIVE & STREAMER"];
  return list[index % list.length];
};

export default function App() {
  // Application and login states
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(false);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loginError, setLoginError] = useState<string | null>(null);

  // Portfolio Filtering States
  const [selectedCategory, setSelectedCategory] = useState<Category | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Gallery Slide-Show States
  const [galleryProject, setGalleryProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  // Auto-cycling gallery interval effect
  React.useEffect(() => {
    if (!galleryProject || !isPlaying) return;
    const galleryImages = galleryProject.gallery || [galleryProject.imageUrl];
    if (galleryImages.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [galleryProject, isPlaying]);

  // Admin CRUD states
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [formTitle, setFormTitle] = useState<string>("");
  const [formCategory, setFormCategory] = useState<Category>("CREATIVE & STREAMER");
  const [formClient, setFormClient] = useState<string>("");
  const [formImageUrl, setFormImageUrl] = useState<string>("");
  const [formDescription, setFormDescription] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Premium stock image suggestions for the simulated custom pylon dashboard
  const SAMPLE_IMAGES = [
    { name: "Gold Halo Lettering", url: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&w=800&q=80" },
    { name: "Heavy Engineered Steel", url: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" },
    { name: "Warm Ambient Lightbox", url: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=800&q=80" },
    { name: "Architectural External Pylon", url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80" },
    { name: "Luminous Copper Signboard", url: "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=800&q=80" }
  ];

  // Simulated authentication logic
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setLoginError("Please enter both username and password.");
      return;
    }

    if (username.toLowerCase() === "admin" && password === "future2026") {
      setIsLoggedIn(true);
      setLoginError(null);
      triggerSuccessFeedback("ACCESS CODES SIGNED OFF. SYNCHRONIZING RECORD ENGINE...");
    } else {
      setLoginError("Please use the demo credentials shown below.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUsername("");
    setPassword("");
    setEditingProjectId(null);
    triggerSuccessFeedback("Session closed.");
  };

  const triggerSuccessFeedback = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(null), 4000);
  };

  // Filtration logic
  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "ALL" || project.category === selectedCategory;
    const matchesQuery = 
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  // Create or Update Project Schema
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formTitle.trim() || !formClient.trim() || !formDescription.trim()) {
      alert("Please complete the required project fields.");
      return;
    }

    const finalImageUrl = formImageUrl.trim() || SAMPLE_IMAGES[Math.floor(Math.random() * SAMPLE_IMAGES.length)].url;

    if (editingProjectId) {
      setProjects(prev => prev.map(p => {
        if (p.id === editingProjectId) {
          return {
            ...p,
            title: formTitle,
            category: formCategory,
            client: formClient,
            imageUrl: finalImageUrl,
            description: formDescription,
          };
        }
        return p;
      }));
      triggerSuccessFeedback(`Project [${formTitle}] updated.`);
      setEditingProjectId(null);
    } else {
      const newProject: Project = {
        id: `proj-${Date.now()}`,
        title: formTitle,
        category: formCategory,
        client: formClient,
        imageUrl: finalImageUrl,
        description: formDescription,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setProjects(prev => [newProject, ...prev]);
      triggerSuccessFeedback(`Project [${formTitle}] added to the portfolio.`);
    }

    clearForm();
  };

  const clearForm = () => {
    setFormTitle("");
    setFormCategory("CREATIVE & STREAMER");
    setFormClient("");
    setFormImageUrl("");
    setFormDescription("");
    setEditingProjectId(null);
  };

  const handleEditInit = (project: Project) => {
    setEditingProjectId(project.id);
    setFormTitle(project.title);
    setFormCategory(project.category);
    setFormClient(project.client);
    setFormImageUrl(project.imageUrl);
    setFormDescription(project.description);
    
    const formElement = document.getElementById("admin-form-anchor");
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDeleteProject = (projectId: string, title: string) => {
    if (confirm(`Are you sure you want to remove [${title}] from the portfolio?`)) {
      setProjects(prev => prev.filter(p => p.id !== projectId));
      triggerSuccessFeedback(`Project [${title}] removed from the portfolio.`);
      if (editingProjectId === projectId) {
        clearForm();
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-[#f3f4f6] font-sans overflow-x-hidden selection:bg-[#f26422]/30 selection:text-[#111111]">
      {/* Background elegant vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#111111] via-[#070707] to-[#040404] pointer-events-none z-0"></div>

      {/* Header element */}
      <Header
        isAdminOpen={isAdminOpen}
        onToggleAdmin={() => setIsAdminOpen(!isAdminOpen)}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />

      {/* BROADCAST SUCCESS DIALOGUE */}
      {successMessage && (
        <div className="fixed bottom-6 right-6 z-50 p-5 bg-white border border-[#054483] text-[#111827] font-serif text-[11px] shadow-brand-soft flex items-center gap-3">
          <Check className="w-4 h-4 text-[#f26422]" />
          <div>
            <div className="font-serif font-bold tracking-wider text-[#f26422]">UPDATE COMPLETE</div>
            <div className="text-[#111827]/80 font-sans tracking-wide leading-relaxed mt-0.5">{successMessage}</div>
          </div>
        </div>
      )}

      {/* VIEWPORT SELECTOR */}
      {isAdminOpen ? (
        /* ========================================================================= */
        /* ==================== PRIVATE CLOUD ADMIN REGISTRY ====================== */
        /* ========================================================================= */
        <div className="max-w-7xl mx-auto px-4 py-10 relative z-10 font-mono text-xs">
          {/* Dashboard Header Bar */}
          <div className="mb-8 p-6 bg-[#111111] border border-[#054483] rounded-sm shadow-brand-soft cyber-glow-purple flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 text-[#f26422] text-[10px] font-bold tracking-widest uppercase mb-1.5 font-mono">
                <Lock className="w-4 h-4" />
                <span>PROJECT RECORDS MANAGEMENT</span>
              </div>
              <h1 className="font-serif font-bold text-2xl tracking-normal text-[#f3f4f6] glitch-text-active" data-text="PROJECT PORTAL">
                PROJECT <span className="text-[#f26422] italic">PORTAL</span>
              </h1>
              <p className="text-xs text-[#a3a3a3] font-sans mt-1.5 max-w-xl leading-relaxed tracking-wider">
                Update project details and keep the public portfolio aligned with the latest work and contact information.
              </p>
            </div>
            
            {!isLoggedIn && (
              <div className="px-3 py-1.5 bg-[#f26422]/10 border border-[#054483]/50 text-[#f26422] text-[9px] font-bold tracking-widest flex items-center gap-1.5 rounded-sm font-mono cyber-glow-cyan">
                <AlertCircle className="w-3.5 h-3.5" />
                <span>RESTRICTED ACCESS</span>
              </div>
            )}
          </div>

          {!isLoggedIn ? (
            /* ==================== LOGIN COMPONENT ==================== */
            <div className="max-w-md mx-auto my-14 relative font-serif text-sm cyber-float">
              <div className="absolute inset-0 bg-[#054483]/20 rounded-sm blur-md cyber-pulse"></div>
              <div className="relative p-6 sm:p-8 bg-[#0a0a0a] border border-[#054483]/50 rounded-sm shadow-brand-heavy">
                <div className="text-center mb-6">
                  <div className="inline-block p-3 bg-[#f26422]/10 border border-[#054483]/30 text-[#f26422] rounded-full mb-3.5">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h2 className="font-serif text-xl font-bold tracking-wide text-[#111827]">
                    PROJECT PORTAL ACCESS
                  </h2>
                  <p className="text-[#111827]/40 text-[10px] mt-1 font-mono tracking-widest uppercase">
                    ENTER THE ADMIN CREDENTIALS TO CONTINUE
                  </p>
                </div>

                {loginError && (
                  <div className="mb-4.5 p-3.5 bg-red-950/20 border border-red-500/50 text-[#ff8080] text-[11px] font-mono flex items-start gap-2 rounded-sm leading-relaxed">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{loginError}</span>
                  </div>
                )}

                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[#a3a3a3] mb-1 tracking-widest font-bold uppercase text-[9px] font-mono">
                      USERNAME:
                    </label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. admin"
                      className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 rounded-sm focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan tracking-widest uppercase font-mono text-xs"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[#a3a3a3] mb-1 tracking-widest font-bold uppercase text-[9px] font-mono">
                      PASSWORD:
                    </label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="e.g. future2026"
                      className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 rounded-sm focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan tracking-widest font-mono text-xs"
                      required
                    />
                  </div>

                  <div className="p-3.5 bg-black/40 border border-[#054483]/20 text-[#111827]/60 space-y-1 rounded-sm text-[10px] font-sans leading-relaxed tracking-wider">
                    <span className="font-bold text-[10px] text-[#f26422] flex items-center gap-1 font-mono">
                      <Unlock className="w-3.5 h-3.5" /> SECURITY SYSTEM CREDENTIALS:
                    </span>
                    <div className="flex justify-between font-mono text-[9px] select-all">
                      <span>OPERATORID: <strong className="text-white">admin</strong></span>
                      <span>KEYBOARDPASS: <strong className="text-white">future2026</strong></span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="admin-submit-login-btn"
                    className="w-full cursor-pointer bg-[#f26422]/10 hover:bg-[#f26422]/20 text-[#f26422] font-serif font-bold py-3.5 uppercase border border-[#054483] rounded-sm transition-all duration-300 hover:shadow-brand-soft tracking-widest text-[11px]"
                  >
                    ACCESS PORTAL &gt;&gt;
                  </button>
                </form>
              </div>
            </div>
          ) : (
            /* ==================== SECURE RECORDS MANAGEMENT MODULE ==================== */
            <div className="space-y-8 font-serif">
              {/* Top Analytical Monitors */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-[#111111] border border-[#054483]/40 rounded-sm cyber-glow-purple">
                  <div className="text-white/40 text-[9px] font-mono uppercase tracking-widest">PROJECT RECORDS:</div>
                  <div className="font-serif font-bold text-lg text-[#f26422] mt-1">{projects.length} ENTRIES</div>
                  <div className="text-[9px] text-[#a3a3a3] mt-0.5 font-sans tracking-wide">UPDATED IN PORTAL</div>
                </div>

                <div className="p-4 bg-[#111111] border border-[#054483]/40 rounded-sm">
                  <div className="text-white/40 text-[9px] font-mono uppercase tracking-widest">ACTIVE DIVISIONS:</div>
                  <div className="font-serif font-bold text-lg text-[#f3f4f6] mt-1">HM &amp; ENERGY SIGN</div>
                  <div className="text-[9px] text-[#a3a3a3] mt-0.5 font-sans tracking-wide">SIGNAGE &amp; FABRICATION</div>
                </div>

                <div className="p-4 bg-[#111111] border border-[#054483]/40 rounded-sm cyber-glow-cyan">
                  <div className="text-white/40 text-[9px] font-mono uppercase tracking-widest">ACCESS LEVEL:</div>
                  <div className="font-serif font-bold text-lg text-[#f26422] mt-1">ADMIN</div>
                  <div className="text-[9px] text-[#a3a3a3] mt-0.5 font-sans tracking-wide">AUTHORIZED UPDATES</div>
                </div>

                <div className="p-4 bg-[#111111] border border-[#054483]/40 rounded-sm">
                  <div className="text-white/40 text-[9px] font-mono uppercase tracking-widest">LAST UPDATED:</div>
                  <div className="font-serif font-bold text-lg text-[#f26422] mt-1 tracking-wider uppercase">
                    {new Date().toISOString().substring(11, 19)} UTC
                  </div>
                  <div className="text-[9px] text-[#111827]/40 mt-0.5 font-sans tracking-wide font-medium">PORTAL STATUS ACTIVE</div>
                </div>
              </div>

              {/* Grid content columns */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: ACTIVE SITES LIST AND REMOVERS (Col-7) */}
                <div className="lg:col-span-7 bg-[#111111] border border-[#054483]/40 rounded-sm p-5 space-y-4 cyber-glow-purple">
                  <div className="flex justify-between items-center border-b border-white/15 pb-3">
                    <h3 className="font-serif font-bold text-sm text-[#f3f4f6] tracking-widest uppercase flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-[#f26422]" />
                      <span>PROJECT RECORDS TABLE</span>
                    </h3>
                    <span className="text-[9px] bg-white/5 border border-white/10 px-1.5 py-0.5 text-[#f26422]/70 font-mono tracking-widest font-bold">
                      REGISTER_COUNT: {projects.length}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-sans text-xs min-w-[500px] tracking-wider leading-relaxed">
                      <thead>
                        <tr className="border-b border-white/10 pb-2 text-white/40 font-bold uppercase tracking-wider text-[10px] font-serif">
                          <th className="py-2.5">PROJECT TITLE</th>
                          <th className="py-2.5">SERVICE TYPE</th>
                          <th className="py-2.5">CLIENT</th>
                          <th className="py-2.5 text-right font-serif font-bold text-[#f26422]">ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 font-sans">
                        {projects.map((project) => (
                          <tr key={project.id} className="hover:bg-white/5 transition-colors duration-200">
                            <td className="py-3.5 pr-2">
                              <span className="font-serif font-bold text-[#f3f4f6] block truncate max-w-[170px]">{project.title}</span>
                              <span className="text-[9px] text-[#f26422] font-mono tracking-widest lowercase">{project.id}</span>
                            </td>
                            <td className="py-3.5">
                              <span className="px-2 py-0.5 bg-[#f26422]/10 border border-[#054483]/30 text-[#f26422] font-bold text-[9px] tracking-wider font-mono cyber-glow-cyan">
                                {project.category}
                              </span>
                            </td>
                            <td className="py-3.5 text-[#a3a3a3] max-w-[100px] truncate">{project.client}</td>
                            <td className="py-3.5 text-right">
                              <div className="flex items-center justify-end gap-2 text-[10px] font-mono">
                                <button
                                  onClick={() => handleEditInit(project)}
                                  className="p-1 px-2.5 bg-blue-500/10 border border-blue-500/40 text-blue-400 hover:bg-blue-500/20 text-[9px] rounded-sm font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1 cursor-pointer"
                                >
                                  <Edit className="w-3" />
                                  <span>EDIT</span>
                                </button>
                                <button
                                  onClick={() => handleDeleteProject(project.id, project.title)}
                                  className="p-1 px-2.5 bg-red-500/10 border border-red-500/40 text-red-500 hover:bg-red-500/20 text-[9px] rounded-sm font-bold tracking-wider uppercase transition-all duration-200 flex items-center gap-1 cursor-pointer"
                                >
                                  <Trash2 className="w-3" />
                                  <span>ARCHIVE</span>
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {projects.length === 0 && (
                    <div className="p-8 text-center border border-dashed border-white/10 text-white/40 font-mono text-[10px]">
                      NO PROJECTS MATCH THE CURRENT LIST. USE THE FORM ON THE RIGHT TO ADD A NEW ENTRY.
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: DETAILED ADD / UPDATE COMPILE MODULE (Col-5) */}
                <div id="admin-form-anchor" className="lg:col-span-5 bg-[#111111] border border-[#054483]/50 rounded-sm p-5 shadow-brand-soft cyber-glow-cyan relative">
                  <div className="absolute top-2.5 right-4 flex items-center gap-1 font-mono text-[9px] text-[#a3a3a3]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#f26422]"></span>
                    <span>STANDARDS APPROVED COMPILER</span>
                  </div>

                  <div className="border-b border-white/15 pb-3 mb-4">
                    <h3 className="font-serif font-bold text-sm text-[#111827] tracking-widest uppercase flex items-center gap-2">
                       <Plus className="w-4 h-4 text-[#f26422]" />
                       <span>{editingProjectId ? "UPDATE PROJECT ENTRY" : "ADD NEW PROJECT ENTRY"}</span>
                    </h3>
                    <p className="text-[10px] text-white/40 font-mono mt-0.5">
                      {editingProjectId ? `UPDATING PROJECT RECORD [${editingProjectId}]` : "New entries will appear in the public project list below"}
                    </p>
                  </div>

                  <form onSubmit={handleSaveProject} className="space-y-4 text-xs font-sans tracking-wide leading-relaxed">
                    <div>
                      <label className="block text-[#a3a3a3] mb-1 font-bold tracking-widest font-mono text-[9px] uppercase">
                        1. PROJECT TITLE:
                      </label>
                      <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="e.g. Royal Residencia Golden Front Canopy LED"
                        className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan font-mono rounded-sm text-xs selection:bg-[#f26422]/30"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#a3a3a3] mb-1 font-bold tracking-widest font-mono text-[9px] uppercase">
                          2. SERVICE TYPE:
                        </label>
                        <select
                          value={formCategory}
                          onChange={(e) => setFormCategory(e.target.value as Category)}
                          className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan font-mono rounded-sm text-xs uppercase cursor-pointer"
                        >
                          <option value="CREATIVE & STREAMER">CREATIVE & STREAMER</option>
                          <option value="FABRICATION & EVENTS">FABRICATION & EVENTS</option>
                          <option value="3D SIGNBOARDS">3D SIGNBOARDS</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[#a3a3a3] mb-1 font-bold tracking-widest font-mono text-[9px] uppercase">
                          3. CLIENT NAME:
                        </label>
                        <input
                          type="text"
                          value={formClient}
                          onChange={(e) => setFormClient(e.target.value)}
                          placeholder="e.g. Capital Smart City"
                          className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan font-mono rounded-sm text-xs selection:bg-[#f26422]/30"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#a3a3a3] mb-1 font-bold tracking-widest font-mono text-[9px] uppercase">
                        4. IMAGE REFERENCE:
                      </label>
                      <input
                        type="text"
                        value={formImageUrl}
                        onChange={(e) => setFormImageUrl(e.target.value)}
                        placeholder="https://images.unsplash.com/photo-..."
                        className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan font-mono rounded-sm text-xs selection:bg-[#f26422]/30"
                      />
                      
                      {/* Presets Grid for image selection simulation and simplicity */}
                      <div className="mt-3">
                        <span className="text-[9px] tracking-widest font-bold font-mono text-[#111827]/40 block mb-1.5 uppercase">SPECIMEN PRESETS CATALOGUE (CHOOSE SPEC):</span>
                        <div className="grid grid-cols-5 gap-1.5">
                          {SAMPLE_IMAGES.map((img, idx) => (
                            <button
                              key={idx}
                              type="button"
                              title={img.name}
                              onClick={() => setFormImageUrl(img.url)}
                              className={`h-9 border bg-cover bg-center rounded-sm transition-all duration-200 cursor-pointer ${
                                formImageUrl === img.url 
                                  ? "border-[#054483] ring-1 ring-[#B8860B]" 
                                  : "border-white/10 opacity-70 hover:opacity-100"
                              }`}
                              style={{ backgroundImage: `url(${img.url})` }}
                            ></button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#a3a3a3] mb-1 font-bold tracking-widest font-mono text-[9px] uppercase">
                        5. PROJECT DESCRIPTION:
                      </label>
                      <textarea
                        value={formDescription}
                        onChange={(e) => setFormDescription(e.target.value)}
                        rows={3.5}
                        placeholder="Add a short description of the work, materials, or installation details..."
                        className="w-full bg-[#141414] border border-[#054483]/30 text-[#f3f4f6] p-2.5 focus:outline-none focus:border-[#f26422] focus:cyber-glow-cyan font-mono rounded-sm tracking-wide text-xs leading-relaxed selection:bg-[#f26422]/30"
                        required
                      ></textarea>
                    </div>

                    <div className="flex gap-3 pt-2 font-mono">
                      <button
                        type="submit"
                        className="flex-grow cursor-pointer bg-[#f26422]/10 hover:bg-[#f26422]/25 text-[#f26422] font-serif font-bold py-3.5 uppercase border border-[#054483] rounded-sm transition-all duration-300 hover:shadow-brand-soft tracking-widest text-[11px]"
                      >
                        {editingProjectId ? "UPDATE PROJECT" : "SAVE PROJECT"}
                      </button>
                      
                      {editingProjectId && (
                        <button
                          type="button"
                          onClick={clearForm}
                          className="px-4.5 cursor-pointer bg-transparent border border-white/20 text-[#111827]/60 hover:text-white hover:border-white/50 py-3.5 rounded-sm transition-all duration-200"
                        >
                          ABORT
                        </button>
                      )}
                    </div>
                  </form>
                </div>

              </div>
            </div>
          )}
        </div>
      ) : (
        /* ========================================================================= */
        /* ==================== PUBLIC PORTFOLIO COMPONENT LAYOUT ==================== */
        /* ========================================================================= */
        <div className="relative z-10 transition-opacity duration-500">
          
          {/* THE LUXURY VANGUARD HERO SECTION */}
          <Hero />

          {/* TRADTIONAL CLIENTS GRID EMBROIDERY */}
          <ClientsList />

          {/* MAIN PUBLIC PORTFOLIO FILTER WITH IMAGE CARDS */}
          <section className="bg-[#070707] py-20 border-b border-[#054483]/20 relative scanline-effect">
            <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>
            
            <div className="max-w-7xl mx-auto px-4 relative z-10">
              
              {/* Dynamic Subheading */}
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
                <div>
                  <div className="flex items-center gap-2 text-[#f26422] font-mono text-xs tracking-widest uppercase mb-1.5 font-bold">
                    <Sliders className="w-4 h-4 text-[#f26422]" />
                    <span>RECENT PROJECTS</span>
                  </div>
                  <h2 className="font-serif font-bold text-2xl sm:text-4xl text-[#f3f4f6] tracking-tight uppercase glitch-text-active" data-text="OUR PROJECTS">
                    OUR <span className="text-[#f26422] italic font-semibold animated-neon-underline">PROJECTS</span>
                  </h2>
                  <p className="text-[#a3a3a3] font-sans text-xs sm:text-sm mt-2 max-w-xl leading-loose tracking-wider">
                    A selection of signage, fabrication, and display work completed for commercial clients. Use the filters below to review the services and projects we support.
                  </p>
                </div>

                {/* SEARCH INPUT BAR */}
                <div className="relative w-full sm:w-80">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-[#f26422]/60 font-mono">
                    <Search className="w-4 h-4" />
                  </span>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="SEARCH PROJECTS..."
                    className="w-full bg-[#111111] border border-[#054483]/50 text-[#f3f4f6] pl-10 pr-4 py-2.5 font-mono text-xs focus:outline-none focus:border-[#f26422] placeholder-white/30 rounded-sm uppercase tracking-wider selection:bg-[#f26422]/30 cyber-glow-purple focus:cyber-glow-cyan"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-white/50 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* DYNAMIC JAVASCRIPT CATEGORY ROUTERS */}
              <div className="flex flex-wrap items-center gap-2 md:gap-3 mb-10 pb-6 border-b border-white/10 font-mono">
                <span className="text-[9px] text-[#f26422] uppercase tracking-widest mr-2.5 flex items-center gap-1.5 font-bold">
                  <Filter className="w-3.5 h-3.5" /> SPECIFICATIONS_ROUTER:
                </span>
                
                {[
                  "ALL",
                  "CREATIVE & STREAMER",
                  "FABRICATION & EVENTS",
                  "3D SIGNBOARDS"
                ].map((catFilter) => {
                  const isActive = selectedCategory === catFilter;
                  return (
                    <button
                      key={catFilter}
                      onClick={() => setSelectedCategory(catFilter as Category | "ALL")}
                      className={`cursor-pointer px-4 px-1.5 py-1 text-[11px] tracking-wider border rounded-full transition-all duration-300 ${
                        isActive
                          ? "bg-[#f26422]/15 border-[#054483] text-[#f26422] font-bold"
                          : "bg-transparent border-white/10 text-white/50 hover:text-[#111827] hover:border-white/30 hover:bg-[#f26422]/5"
                      }`}
                    >
                      {catFilter}
                    </button>
                  );
                })}

                <span className="ml-auto text-[10px] text-[#111827]/30 hidden md:inline font-mono uppercase tracking-widest">
                  SHOWN: <strong className="text-white font-bold">{filteredProjects.length}</strong> / {projects.length} PROJECTS
                </span>
              </div>

              {/* CLASSIFIED PORTFOLIO IMAGE CARD GRID */}
              {filteredProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredProjects.map((project, idx) => {
                    const isEven = idx % 2 === 0;
                    return (
                      <div
                        key={project.id}
                        id={`project-card-${project.id}`}
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer group flex flex-col bg-[#111111] border border-[#054483]/40 hover:border-[#f26422] rounded-sm transition-all duration-300 hover:-translate-y-1 z-10 relative overflow-hidden shadow-brand-soft hover:shadow-brand-heavy hover:cyber-glow-cyan cyber-float hover:cyber-float-paused"
                      >
                        {/* Static Category Tag */}
                        <div className="absolute top-3 left-3 z-20 font-mono text-[8px] bg-black/80 px-2 py-0.5 border border-white/10 text-white/80 select-none tracking-widest rounded-sm">
                          REG://{project.category.replace(/\s+/g, "_")}
                        </div>

                        {/* Top Accent bronze/gold borders */}
                        <div className="h-1 w-full bg-[#f26422]"></div>

                        {/* Aspect Ratio Image Canvas */}
                        <div className="relative h-56 overflow-hidden bg-black flex items-center justify-center">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-80 group-hover:opacity-100"
                            loading="lazy"
                            onError={(e)=>{
                              (e.target as HTMLImageElement).src = SAMPLE_IMAGES[0].url;
                            }}
                          />
                          
                          {/* Fine luxury hover overlay details */}
                          <div className="absolute inset-0 bg-black/85 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 z-30">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(project);
                              }}
                              className="cursor-pointer w-44 py-2 border font-mono text-[9px] tracking-widest bg-[#f0f4f8] hover:bg-[#f26422] text-[#f26422] hover:text-[#121616] rounded-sm shadow-md uppercase border-[#054483] font-bold transition-all duration-300 hover:-translate-y-0.5"
                            >
                              VIEW DETAILS
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setGalleryProject(project);
                                setCurrentImageIndex(0);
                                setIsPlaying(true);
                              }}
                              className="cursor-pointer w-44 py-2 border font-mono text-[9px] tracking-widest bg-[#f26422]/15 hover:bg-[#f26422] text-[#f26422] hover:text-[#121616] rounded-sm shadow-md uppercase border-[#054483]/60 hover:border-[#054483] font-bold transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-1.5"
                            >
                              <span className="w-1.5 h-1.5 bg-[#f26422] rounded-full brand-pulse-glow"></span>
                              VIEW GALLERY
                            </button>
                          </div>
                        </div>

                        {/* Meta Specifications */}
                        <div className="p-5 flex-grow flex flex-col justify-between font-sans bg-[#070707] border-t border-[#054483]/20">
                          <div>
                            <div className="flex justify-between items-center mb-1.5 font-mono text-[9px] tracking-widest">
                              <span className="text-[#f26422] font-bold uppercase">
                                CLIENT: {project.client}
                              </span>
                              <span className="text-[#f3f4f6]/40 font-medium">
                                {project.createdAt}
                              </span>
                            </div>
                            <h3 className="font-serif font-bold text-lg text-[#f3f4f6] tracking-normal group-hover:text-[#f26422] transition-colors duration-200 line-clamp-1 capitalize">
                              {project.title}
                            </h3>
                            <p className="text-[#a3a3a3] text-xs tracking-wider leading-relaxed mt-2.5 line-clamp-2">
                              {project.description}
                            </p>
                          </div>

                          {/* Footer specifications indicator */}
                          <div className="mt-5 pt-4 border-t border-white/5 flex justify-between items-center font-mono text-[9px] text-[#111827]/30">
                            <span className="uppercase text-[8px] tracking-widest">ID CODE: {project.id}</span>
                            <span className="flex items-center gap-1 group-hover:text-[#111827] transition-colors duration-300 font-bold uppercase text-[8px] tracking-wider">
                              <span>VIEW PROJECT</span>
                              <ExternalLink className="w-3.5 h-3.5 group-hover:text-[#f26422] transition-colors" />
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="p-16 text-center bg-[#111111] border border-[#054483]/30 rounded-sm cyber-glow-purple">
                  <div className="max-w-md mx-auto font-sans text-xs text-[#f3f4f6]/40 space-y-4">
                    <p className="font-mono tracking-widest uppercase text-[#f26422] font-bold">NO PROJECTS MATCH THE CURRENT FILTER</p>
                    <button
                      onClick={() => { setSelectedCategory("ALL"); setSearchQuery(""); }}
                      className="cursor-pointer px-4.5 py-2 font-mono text-[10px] tracking-widest bg-white/5 border border-[#054483] text-white hover:bg-[#f26422]/20 hover:border-[#f26422] transition-all duration-200"
                    >
                      RESET FILTERS
                    </button>
                  </div>
                </div>
              )}

            </div>
          </section>

          {/* SENSORY SPECTOR SPECIFIED VIEW OVERLAY MODAL */}
          {selectedProject && (
            <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4">
              <div 
                className="w-full max-w-2xl bg-white border border-[#054483] rounded-sm p-6 relative overflow-hidden shadow-brand-heavy max-h-[90vh] overflow-y-auto"
                onClick={(e)=> e.stopPropagation()}
              >
                {/* Thin golden accent border */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#B8860B] to-[#FAF9F5]/30"></div>

                <button 
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4.5 right-4.5 p-2 bg-black/60 border border-[#054483]/30 text-[#f26422] hover:text-white hover:border-[#054483] transition-colors rounded-sm cursor-pointer z-50 animate-none"
                  aria-label="Close dialog"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="font-mono text-[#f26422] text-[10px] tracking-widest uppercase mb-1.5 flex items-center gap-1.5 font-bold">
                  <Eye className="w-3.5 h-3.5" />
                  <span>PROJECT DETAILS</span>
                </div>

                <h3 className="font-serif font-bold text-2xl text-[#111827] tracking-tight uppercase mb-4 border-b border-white/10 pb-3 block">
                  {selectedProject.title}
                </h3>

                {/* Specific details and layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="relative h-48 bg-[#f0f4f8] border border-white/10 rounded-sm overflow-hidden">
                    <img 
                      src={selectedProject.imageUrl} 
                      alt={selectedProject.title} 
                      className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute bottom-2 left-2 bg-black/85 px-2 py-0.5 border border-white/10 text-white/50 text-[8px] font-mono select-none uppercase">
                      REFERENCE IMAGE
                    </div>
                  </div>

                  {/* Classical Architectural Specification Sheet table */}
                  <div className="font-sans text-xs space-y-2 bg-black/40 p-4 border border-white/5 rounded-sm tracking-wider leading-relaxed">
                    <div className="text-[#f26422] font-mono text-[9px] font-bold tracking-widest uppercase mb-2">PROJECT SUMMARY:</div>
                    
                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-[#111827]/40 uppercase text-[9px] font-mono tracking-wider">SERVICE TYPE</span>
                      <span className="text-[#111827] bg-[#f26422]/10 border border-[#054483]/30 px-1.5 py-0.5 text-[9px] font-mono tracking-widest font-bold">{selectedProject.category}</span>
                    </div>

                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-[#111827]/40 uppercase text-[9px] font-mono tracking-wider">CLIENT</span>
                      <span className="text-[#f26422] font-bold font-serif">{selectedProject.client}</span>
                    </div>

                    <div className="flex justify-between items-center py-1.5 border-b border-white/5">
                      <span className="text-[#111827]/40 uppercase text-[9px] font-mono tracking-wider">PROJECT STATUS</span>
                      <span className="text-[#111827] font-medium font-mono text-[10px]">AVAILABLE ON REQUEST</span>
                    </div>

                    <div className="flex justify-between items-center py-1.5">
                      <span className="text-[#111827]/40 uppercase text-[9px] font-mono tracking-wider">DATE ADDED</span>
                      <span className="text-[#111827] text-[11px] font-mono font-semibold">{selectedProject.createdAt}</span>
                    </div>
                  </div>
                </div>

                {/* Content statement */}
                <div className="space-y-4 font-sans text-xs tracking-wider leading-relaxed text-[#111827]/80">
                  <div className="p-4 bg-black/40 border-l-2 border-[#054483] leading-relaxed">
                    <div className="font-bold text-[#f26422] font-mono text-[9px] tracking-widest uppercase mb-1.5 flex items-center gap-1.5">
                      <Info className="w-4 h-4" /> PROJECT OVERVIEW:
                    </div>
                    {selectedProject.description}
                  </div>

                  {/* Standard high ranking specifications details */}
                  <div className="grid grid-cols-3 gap-2.5 text-[9px] font-mono uppercase tracking-widest text-center text-white/50 border-t border-white/10 pt-4.5">
                    <div className="p-2 bg-white/5 rounded-sm">
                      <div>QUALITY</div>
                      <div className="text-white font-bold mt-0.5">PROFESSIONAL FINISH</div>
                    </div>
                    <div className="p-2 bg-white/5 rounded-sm">
                      <div>MATERIALS</div>
                      <div className="text-white font-bold mt-0.5">DURABLE INSTALLATION</div>
                    </div>
                    <div className="p-2 bg-white/5 rounded-sm">
                      <div>SUPPORT</div>
                      <div className="text-white font-bold mt-0.5">PROJECT CONSULTATION</div>
                    </div>
                  </div>
                </div>

                {/* Actions dialogue */}
                <div className="mt-6 flex flex-wrap justify-end gap-3 pt-3.5 border-t border-white/10 font-mono text-xs">
                  <button 
                    onClick={() => {
                      setGalleryProject(selectedProject);
                      setSelectedProject(null); // safely close the spec sheet to focus on the gallery
                      setCurrentImageIndex(0);
                      setIsPlaying(true);
                    }}
                    className="cursor-pointer px-4.5 py-2.5 bg-[#f26422]/20 hover:bg-[#f26422]/30 text-[#f26422] border border-[#054483] rounded-sm transition-all duration-300 font-bold uppercase text-[10px] tracking-widest flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 bg-[#f26422] rounded-full brand-pulse-glow"></span>
                    <span>VIEW PROJECT GALLERY</span>
                  </button>
                  <button 
                    onClick={() => {
                      if (confirm(`Would you like to request project information for [${selectedProject.title}]?`)) {
                        alert("Thank you. Our team will contact you shortly regarding this project.");
                      }
                    }}
                    className="cursor-pointer px-4.5 py-2.5 bg-[#f26422]/5 hover:bg-[#f26422]/15 text-[#111827] border border-white/10 rounded-sm transition-all duration-300 font-bold uppercase text-[10px] tracking-widest"
                  >
                    REQUEST PROJECT DETAILS
                  </button>
                  <button 
                    onClick={() => setSelectedProject(null)}
                    className="cursor-pointer px-4 py-2.5 bg-transparent border border-white/20 hover:border-white/55 text-white/60 hover:text-white rounded-sm transition-colors text-[10px] tracking-widest"
                  >
                    CLOSE
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* HIGH-END CRAFTSMANSHIP MULTI-IMAGE GALLERY VIEW MODAL */}
          {galleryProject && (() => {
            const galleryImages = galleryProject.gallery && galleryProject.gallery.length > 0 
              ? galleryProject.gallery 
              : [galleryProject.imageUrl];
            const activeImage = galleryImages[currentImageIndex];
            const activeDescription = getCraftsmanshipDetail(galleryProject.title, currentImageIndex, galleryProject.category);

            return (
              <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 flex items-center justify-center p-4">
                <div 
                  className="w-full max-w-4xl bg-[#141818] border border-[#054483] rounded-sm p-6 md:p-8 relative overflow-hidden shadow-brand-heavy max-h-[95vh] overflow-y-auto flex flex-col"
                  onClick={(e)=> e.stopPropagation()}
                >
                  {/* Subtle luxury neon line overlay */}
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#B8860B] via-[#FAF9F5] to-[#B8860B]/20"></div>

                  {/* Header Title Bar */}
                  <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-5">
                    <div>
                      <div className="font-mono text-[#f26422] text-[9px] tracking-widest uppercase mb-1 flex items-center gap-1.5 font-bold">
                        <span className="w-2 h-2 bg-[#f26422] rounded-full brand-pulse-glow"></span>
                        <span>PROJECT GALLERY</span>
                      </div>
                      <h3 className="font-serif font-bold text-xl md:text-2xl text-[#111827] tracking-tight uppercase">
                        {galleryProject.title}
                      </h3>
                      <p className="font-mono text-[9px] text-[#111827]/40 uppercase tracking-widest mt-0.5">
                        CLIENT: {galleryProject.client} | SECTOR: {galleryProject.category}
                      </p>
                    </div>

                    <button 
                      onClick={() => setGalleryProject(null)}
                      className="p-2 bg-black/60 border border-[#054483]/40 text-[#f26422] hover:text-white hover:border-[#054483] transition-colors rounded-sm cursor-pointer"
                      aria-label="Close dialog"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {/* High Quality Cinematic Image Viewport */}
                  <div className="relative aspect-[16/9] w-full bg-black/60 border border-white/15 rounded-sm overflow-hidden flex items-center justify-center group/view">
                    <img 
                      src={activeImage} 
                      alt={`${galleryProject.title} Detail ${currentImageIndex + 1}`} 
                      className="w-full h-full object-cover select-none transition-all duration-500 ease-in-out"
                    />

                    {/* Left/Right Hot-spots & Indicators */}
                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev === 0 ? galleryImages.length - 1 : prev - 1))}
                      className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/70 hover:bg-[#f26422] border border-[#054483]/30 hover:border-[#054483] text-white hover:text-black transition-all duration-200 rounded-sm cursor-pointer shadow-lg group-hover/view:translate-x-1"
                      title="Previous Craft Detail"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                      onClick={() => setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 bg-black/70 hover:bg-[#f26422] border border-[#054483]/30 hover:border-[#054483] text-white hover:text-black transition-all duration-200 rounded-sm cursor-pointer shadow-lg group-hover/view:-translate-x-1"
                      title="Next Craft Detail"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Progress indicators bottom right */}
                    <div className="absolute bottom-3 right-3 bg-black/85 px-3 py-1 border border-white/10 text-[#111827]/70 text-[9px] font-mono select-none tracking-widest rounded-sm">
                      SPECIFICATION SHOT: {currentImageIndex + 1} / {galleryImages.length}
                    </div>

                    {/* Category Overlay Tag */}
                    <div className="absolute top-3 left-3 bg-[#f26422] px-2.5 py-0.5 border border-white/20 text-black text-[9px] font-mono font-bold tracking-widest select-none rounded-sm uppercase">
                      PROJECT VIEW
                    </div>
                  </div>

                  {/* Thumbnail Row & Carousel Selectors */}
                  <div className="mt-4 grid grid-cols-4 gap-3 bg-black/20 p-2.5 border border-white/5 rounded-sm">
                    {galleryImages.map((img, idx) => {
                      const isActive = idx === currentImageIndex;
                      return (
                        <button
                          key={idx}
                          onClick={() => {
                            setCurrentImageIndex(idx);
                            setIsPlaying(false); // pause on direct selection
                          }}
                          className={`relative aspect-[4/3] rounded-sm overflow-hidden border transition-all duration-300 cursor-pointer ${
                            isActive 
                              ? "border-[#054483] ring-1 ring-[#B8860B] opacity-100" 
                              : "border-white/10 opacity-40 hover:opacity-85"
                          }`}
                        >
                          <img 
                            src={img} 
                            alt="thumbnail" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center font-mono text-[9px] text-[#f26422] font-bold bg-black/20 select-none">
                            {idx + 1}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Craftsmanship Narrative Box */}
                  <div className="mt-6 p-5 bg-gray-50 border-l-2 border-[#054483] rounded-r-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2.5 mb-2.5">
                      <div className="font-mono text-[#f26422] text-[10px] tracking-widest uppercase font-bold flex items-center gap-1.5">
                        <Award className="w-4 h-4 text-[#f26422]" />
                        <span>PROJECT NOTES:</span>
                      </div>
                      
                      {/* Interactive Active Play-Cycle Indicators */}
                      <button
                        onClick={() => setIsPlaying(!isPlaying)}
                        className={`cursor-pointer px-3 py-1 font-mono text-[9px] tracking-widest border rounded-sm flex items-center gap-1.5 transition-all duration-200 ${
                          isPlaying 
                            ? "bg-[#f26422]/10 border-[#054483] text-[#f26422]" 
                            : "bg-transparent border-white/20 text-white/50"
                        }`}
                      >
                        {isPlaying ? (
                          <>
                            <Pause className="w-3 h-3 fill-current" />
                            <span>AUTOCYCLE: ON</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3 h-3 fill-current" />
                            <span>AUTOCYCLE: PAUSED</span>
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-white/80 font-sans text-xs tracking-wider leading-relaxed italic">
                      "{activeDescription}"
                    </p>
                  </div>

                  {/* Footer Back/Exit triggers */}
                  <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center font-mono">
                    <button
                      onClick={() => {
                        setSelectedProject(galleryProject);
                        setGalleryProject(null);
                      }}
                      className="cursor-pointer font-bold text-[9px] tracking-widest uppercase text-[#f26422] hover:text-[#111827] transition-all duration-200 flex items-center gap-1.5"
                    >
                      <span>← BACK TO REPORT SHEET</span>
                    </button>

                    <button
                      onClick={() => setGalleryProject(null)}
                      className="cursor-pointer px-5.5 py-2.5 bg-transparent border border-white/20 hover:border-white/55 text-white/60 hover:text-white rounded-sm text-[10px] tracking-widest uppercase font-bold"
                    >
                      CLOSE VIEW
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TIMELESS TRADITIONAL LUXURY FOOTER */}
          <footer className="bg-[#040404] border-t border-[#054483]/20 py-16 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              
              {/* Main Multi-Column Footer Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10 text-xs text-[#a3a3a3]">
                
                {/* Column 1: Brand & Description */}
                <div className="space-y-4">
                  <span className="font-serif text-base font-bold text-white tracking-widest block uppercase glitch-text-active" data-text="FUTURE GROUP">
                    FUTURE GROUP
                  </span>
                  <p className="text-[#a3a3a3] font-sans text-xs tracking-wider leading-relaxed pr-4">
                    Providing professional signage, fabrication, and installation services for commercial and institutional projects.
                  </p>
                  
                  {/* Embedded sub-brands with neat badges */}
                  <div className="pt-2 flex flex-col gap-2">
                    <div className="inline-flex items-center gap-2 border border-white/5 bg-black/40 px-3.5 py-1.5 text-[#f26422] rounded-sm uppercase tracking-widest font-mono text-[9px] font-bold w-fit cyber-glow-cyan">
                      <span className="w-1.5 h-1.5 bg-[#f26422] rounded-full brand-pulse-glow"></span>
                      <span>HM ADVERTISING</span>
                    </div>
                    <div className="inline-flex items-center gap-2 border border-white/5 bg-black/40 px-3.5 py-1.5 text-[#f3f4f6]/80 rounded-sm uppercase tracking-widest font-mono text-[9px] font-bold w-fit">
                      <span className="w-1.5 h-1.5 bg-[#f26422]/60 rounded-full"></span>
                      <span>ENERGY SIGN DIVISION</span>
                    </div>
                  </div>
                </div>

                {/* Column 2: Contact Headquarters Mailing Address */}
                <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-8">
                  <span className="font-serif text-[11px] font-bold text-[#f26422] tracking-widest block uppercase font-mono">
                    I. CONTACT HEADQUARTERS
                  </span>
                  <div className="space-y-2 font-sans tracking-wider leading-relaxed text-[#a3a3a3]">
                    <strong className="text-white font-serif block text-sm">Future Group Holding Corp.</strong>
                    <div className="font-mono text-[11px] space-y-1">
                      <p>M-57 Zainab Tower</p>
                      <p>Link Road Model Town</p>
                      <p>Lahore, Pakistan</p>
                    </div>
                  </div>
                </div>

                {/* Column 3: Simulated Corporate Phone Directory */}
                <div className="space-y-4 border-t md:border-t-0 md:border-l border-white/10 pt-8 md:pt-0 md:pl-8">
                  <span className="font-serif text-[11px] font-bold text-[#f26422] tracking-widest block uppercase font-mono">
                    II. TELEPHONIC DIRECTORY
                  </span>
                  <div className="space-y-2 font-mono text-[10px] text-[#a3a3a3] tracking-wider">
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>MAIN BOARDS:</span>
                      <strong className="text-white">+92 321 9479265</strong>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>HM FABRICATION DEPT:</span>
                      <span className="text-[#f3f4f6]">Ext. 4020</span>
                    </div>
                    <div className="flex justify-between border-b border-white/5 pb-1">
                      <span>ENERGY SIGNAGE LAB:</span>
                      <span className="text-[#f3f4f6]">Ext. 5011</span>
                    </div>
                    <div className="flex justify-between">
                      <span>URGENT CONTRACTING:</span>
                      <span className="text-[#f26422] font-bold">Ext. 9001</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Copyright & Footer Note */}
              <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[#a3a3a3] text-[10px]">
                <div className="font-sans tracking-wide">
                  &copy; 2026 FUTURE GROUP. ALL RIGHTS RESERVED.
                </div>
                <div className="font-mono text-[9px] tracking-widest uppercase text-[#f26422] font-bold">
                  TRUSTED FOR SIGNAGE, FABRICATION & INSTALLATION
                </div>
              </div>

            </div>
          </footer>

        </div>
      )}
    </div>
  );
}
