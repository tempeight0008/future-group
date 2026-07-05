/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { INITIAL_CLIENTS, Client } from "../types";
import { ShieldCheck, ClipboardList, ChevronRight, BarChart2, Star } from "lucide-react";

export default function ClientsList() {
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);
  const [selectedClient, setSelectedClient] = useState<Client | null>(INITIAL_CLIENTS[0]);

  return (
    <section className="bg-[#070707] py-16 border-b border-[#054483]/20 relative scanline-effect">
      <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#f26422] font-mono text-[10px] tracking-widest uppercase mb-2">
              <ClipboardList className="w-4 h-4 text-[#f26422]" />
              <span className="font-bold">OUR HONORABLE CLIENTS</span>
            </div>
            <h2 className="font-serif font-bold text-3xl text-[#f3f4f6] tracking-tight uppercase glitch-text-active" data-text="CLIENTS WE SUPPORT">
              CLIENTS <span className="text-[#054483] animated-neon-underline">WE</span> SUPPORT
            </h2>
          </div>
          <p className="text-sm text-[#a3a3a3] font-sans max-w-md leading-relaxed">
            We are proud to serve a diverse range of organizations and businesses across Pakistan, providing them with top-tier signage and branding solutions.
          </p>
        </div>

        {/* Detailed Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans">
          
          {/* Left panel: interactive navigation lists */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="font-mono text-[10px] text-[#4b5563] uppercase tracking-widest pl-1 font-bold">
              SELECT A CLIENT:
            </div>
            
            {INITIAL_CLIENTS.map((client) => {
              const isActive = selectedClient?.name === client.name;
              const isHovered = hoveredClient === client.name;
              
              return (
                <button
                  key={client.name}
                  onClick={() => setSelectedClient(client)}
                  onMouseEnter={() => setHoveredClient(client.name)}
                  onMouseLeave={() => setHoveredClient(null)}
                  className={`w-full text-left p-4 cursor-pointer font-sans border rounded-sm flex justify-between items-center transition-all duration-300 relative ${
                    isActive
                      ? "bg-[#054483] border-[#054483] text-[#f3f4f6] cyber-glow-purple"
                      : "bg-[#111111] border-[#054483]/30 text-[#a3a3a3] hover:text-[#f3f4f6] hover:border-[#f26422]/50 hover:bg-[#111111]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-1 h-8 rounded-full transition-all duration-300 ${
                      isActive 
                        ? "bg-[#f26422]" 
                        : isHovered 
                        ? "bg-[#f26422]/50" 
                        : "bg-gray-300"
                    }`}></span>
                    <div>
                      <h3 className="font-serif font-bold text-sm tracking-wide uppercase">
                        {client.name}
                      </h3>
                      <p className={`text-[10px] font-mono block tracking-widest ${isActive ? "text-blue-100" : "text-gray-400"}`}>
                        PARTNER_ID://{client.name.replace(/\s+/g, "_").toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-[10px] tracking-wider font-bold">
                    <span className={`${isActive ? "text-[#f26422]" : "text-gray-400"}`}>
                      {isActive ? "SELECTED" : "VIEW DETAILS"}
                    </span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                      isActive ? "text-[#f26422] translate-x-1" : "text-gray-400"
                    }`} />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right panel: Elegant Showcase Card */}
          <div className="lg:col-span-7">
            <div className="h-full p-6 bg-[#111111] border border-[#054483]/30 rounded-sm shadow-brand-soft cyber-glow-purple relative flex flex-col justify-between overflow-hidden">
              
              {selectedClient ? (
                <>
                  <div className="relative z-10 flex-grow flex flex-col justify-between">
                    {/* Top metadata */}
                    <div className="mb-6 flex justify-between items-start border-b border-[#054483]/30 pb-4">
                      <div>
                        <div className="text-[10px] text-[#f26422] font-mono uppercase tracking-widest mb-1.5 font-bold">
                          CLIENT PROFILE
                        </div>
                        <h3 className="font-serif font-bold text-2xl text-[#f3f4f6] tracking-wide uppercase">
                          {selectedClient.name}
                        </h3>
                      </div>
                      <div className="bg-green-500/10 text-green-400 text-[10px] font-mono px-3 py-1.5 border border-green-500/30 flex items-center gap-1.5 rounded-sm font-bold cyber-glow-cyan">
                        <ShieldCheck className="w-4 h-4" />
                        <span>VERIFIED PARTNER</span>
                      </div>
                    </div>

                    {/* Specifications sheets */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-4 font-sans text-sm">
                      <div className="p-5 bg-[#070707] border border-[#054483]/30 text-[#a3a3a3] rounded-sm">
                        <div className="text-[#a3a3a3] text-[10px] font-mono uppercase tracking-widest mb-2 font-bold">SERVICES PROVIDED:</div>
                        <div className="text-[#f3f4f6] font-serif font-bold text-sm mb-4">HM ADVERTISING / ENERGY SIGN</div>
                        
                        <div className="text-[#a3a3a3] text-[10px] font-mono uppercase tracking-widest mb-2 font-bold">PROJECT FOCUS:</div>
                        <div className="text-[#a3a3a3] leading-relaxed tracking-wide font-sans">{selectedClient.tagline}</div>
                      </div>

                      <div className="p-5 bg-[#070707] border border-[#054483]/30 text-sm flex flex-col justify-between rounded-sm">
                        <div>
                          <div className="text-[#a3a3a3] text-[10px] font-mono uppercase tracking-widest mb-2.5 flex items-center gap-1 font-bold">
                            <Star className="w-3.5 h-3.5 text-[#f26422]" />
                            <span>CLIENT SATISFACTION:</span>
                          </div>
                          {/* Quality representation */}
                          <div className="flex items-center gap-1 mb-4">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star key={star} className="w-5 h-5 text-[#f26422] fill-[#f26422] filter drop-shadow-[0_0_5px_rgba(242,100,34,0.5)]" />
                            ))}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2 font-mono text-[9px] tracking-widest uppercase text-[#a3a3a3]">
                          <div>
                            CONTACT: <span className="text-[#f26422] font-bold">+92 321 9479265</span>
                          </div>
                          <div>
                            SUPPORT: <span className="text-[#f26422] font-bold">PROJECT-BASED</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Footer Specifications Info */}
                    <div className="mt-6 border-t border-gray-100 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-[10px] font-mono text-gray-500 gap-2">
                      <div>
                        CLIENT REF: <span className="text-[#054483] font-bold">FG-{selectedClient.name.slice(0, 3).toUpperCase()}-2026</span>
                      </div>
                      <div className="flex gap-4">
                        <span>CONTACT: <strong className="text-[#f26422]">+92 323 3333279</strong></span>
                        <span>EMAIL: <strong className="text-[#054483]">futuregrp.pk@gmail.com</strong></span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="h-full flex items-center justify-center font-sans text-xs text-gray-400">
                  SELECT A CLIENT TO VIEW DETAILS
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
