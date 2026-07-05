const fs = require('fs');

let content = fs.readFileSync('d:\\future-group\\src\\App.tsx', 'utf8');

// Colors
content = content.replace(/bg-\[\#121616\]/g, 'bg-[#f0f4f8]');
content = content.replace(/bg-\[\#1f2424\]/g, 'bg-white');
content = content.replace(/text-\[\#FAF9F5\]/g, 'text-[#111827]');
content = content.replace(/text-\[\#FAF9F5\]\/(\d+)/g, 'text-[#4b5563]');
content = content.replace(/border-\[\#B8860B\]/g, 'border-[#054483]');
content = content.replace(/text-\[\#B8860B\]/g, 'text-[#f26422]');
content = content.replace(/bg-\[\#B8860B\]/g, 'bg-[#f26422]');

// Utilities
content = content.replace(/shadow-gold-glow/g, 'shadow-brand-soft');
content = content.replace(/shadow-gold-heavy/g, 'shadow-brand-heavy');
content = content.replace(/gold-pulse-glow/g, 'brand-pulse-glow');
content = content.replace(/cyber-corners/g, 'brand-corners');
content = content.replace(/cyber-grid/g, 'brand-grid');

// Footer Texts
content = content.replace(/Victoria Assembly Chambers, Suite 400/g, 'M-57 Zainab Tower');
content = content.replace(/12 Old Broad Street/g, 'Link Road Model Town');
content = content.replace(/London, EC2N 1AR, United Kingdom/g, 'Lahore, Pakistan');
content = content.replace(/\+44 \(0\) 20 7946 0812/g, '+92 321 9479265');

// Categories
content = content.replace(/"3D LED SIGNBOARDS"/g, '"CREATIVE & STREAMER"');
content = content.replace(/"FABRICATION"/g, '"FABRICATION & EVENTS"');
content = content.replace(/"DIGITAL CONCEPTS"/g, '"3D SIGNBOARDS"');
content = content.replace(/>3D LED SIGNBOARDS</g, '>CREATIVE & STREAMER<');
content = content.replace(/>FABRICATION</g, '>FABRICATION & EVENTS<');
content = content.replace(/>DIGITAL CONCEPTS</g, '>3D SIGNBOARDS<');

// Background gradients
content = content.replace(/from-\[\#1f2424\] via-\[\#121616\] to-\[\#0d1010\]/g, 'from-white via-[#f0f4f8] to-[#e2e8f0]');

// Also update dark elements inside App.tsx
content = content.replace(/bg-\[\#0d1010\]/g, 'bg-gray-100');
content = content.replace(/bg-\[\#0b1010\]/g, 'bg-white');
content = content.replace(/bg-\[\#0e1212\]/g, 'bg-gray-50');

fs.writeFileSync('d:\\future-group\\src\\App.tsx', content);
console.log('App.tsx updated');
