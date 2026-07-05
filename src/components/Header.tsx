/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Shield, LayoutGrid, Phone, Mail } from "lucide-react";
import logoImage from "../../assets/logo.jpeg";

interface HeaderProps {
  isAdminOpen: boolean;
  onToggleAdmin: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function Header({
  isAdminOpen,
  onToggleAdmin,
  isLoggedIn,
  onLogout,
}: HeaderProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().replace("T", " | ").substring(0, 19));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="border-b border-[#054483]/20 bg-[#070707]/90 backdrop-blur-md sticky top-0 z-50 text-[#f3f4f6] select-none shadow-brand-soft scanline-effect">
      {/* Top corporate precision bar */}
      <div className="bg-[#111111] text-[#a3a3a3] py-2 px-4 text-[11px] font-sans tracking-wide border-b border-[#054483]/30">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <Phone className="w-3.5 h-3.5 text-[#f26422]" />
              +92 321 9479265 | +92 323 3333279
            </span>
            <span className="hidden sm:inline text-white/40">|</span>
            <span className="flex items-center gap-1.5 font-medium hidden sm:flex">
              <Mail className="w-3.5 h-3.5 text-[#f26422]" />
              futuregrp.pk@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[9px] uppercase opacity-80">
            <span className="hidden md:inline">M-57 ZAINAB TOWER LINK ROAD MODEL TOWN LHR</span>
          </div>
        </div>
      </div>

      {/* Main luxurious header */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 font-sans">
        {/* Brand Identity */}
        <div className="flex items-center gap-4">
          <div className="relative overflow-hidden border border-[#054483]/30 rounded-2xl shadow-brand-soft cyber-glow-purple">
            <img src={logoImage} alt="Future Group" className="w-16 object-contain rounded-2xl filter drop-shadow-[0_0_8px_rgba(5,68,131,0.8)]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-3xl font-bold tracking-wide text-[#f3f4f6] glitch-text-active" data-text="FUTURE GROUP">
                FUTURE GROUP
              </span>
            </div>
            <div className="text-[11px] text-[#a3a3a3] tracking-wide font-sans mt-0.5 flex flex-wrap items-center gap-2 font-medium">
              <span className="text-[#f26422] uppercase font-bold tracking-wider">DIVISIONS:</span>
              <span>HM ADVERTISING</span>
              <span className="text-gray-300">&bull;</span>
              <span>ENERGY SIGN</span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 font-mono">
          {isLoggedIn && (
            <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-700 font-mono text-[10px] rounded-sm">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span>ADMIN: CONNECTED</span>
            </div>
          )}

          <button
            onClick={onToggleAdmin}
            id="nav-toggle-btn"
            className={`cursor-pointer px-4.5 py-2.5 font-mono text-[11px] tracking-widest border rounded-sm flex items-center gap-2 transition-all duration-300 font-bold ${
              isAdminOpen
                ? "bg-[#054483] border-[#054483] text-[#f3f4f6] hover:bg-[#0077b6] cyber-glow-purple"
                : "bg-transparent border-[#054483] text-[#f3f4f6] hover:bg-[#054483]/20 hover:cyber-glow-purple"
            }`}
          >
            {isAdminOpen ? (
              <>
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>CLOSE ADMIN</span>
              </>
            ) : (
              <>
                <Shield className="w-3.5 h-3.5" />
                <span>ADMIN PORTAL</span>
              </>
            )}
          </button>

          {isLoggedIn && isAdminOpen && (
            <button
              onClick={onLogout}
              id="header-logout-btn"
              className="cursor-pointer px-3.5 py-2.5 bg-red-50 border border-red-200 text-red-600 hover:bg-red-100 hover:border-red-300 font-mono text-[11px] font-bold rounded-sm transition-all duration-200"
            >
              QUIT
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
