(() => {
  "use strict";

  const html = document.documentElement;
  const main = document.querySelector("main");
  const sidebar = document.querySelector(".sidebar");
  if (!main) return;

  const COURSE_ICONS = {
    "book-open": `<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/>`,
    "brain": `<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>`,
    "briefcase": `<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/>`,
    "calculator": `<rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/>`,
    "car": `<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>`,
    "chart-column": `<path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>`,
    "check": `<path d="M20 6 9 17l-5-5"/>`,
    "circle": `<circle cx="12" cy="12" r="10"/>`,
    "circle-check": `<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>`,
    "circle-x": `<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>`,
    "clipboard-list": `<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>`,
    "coins": `<circle cx="8" cy="8" r="6"/><path d="M18.09 10.37A6 6 0 1 1 10.34 18"/><path d="M7 6h1v4"/><path d="m16.71 13.88.7.71-2.82 2.82"/>`,
    "compass": `<path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"/><circle cx="12" cy="12" r="10"/>`,
    "droplet": `<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z"/>`,
    "factory": `<path d="M2 20a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8l-7 5V8l-7 5V4a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M17 18h1"/><path d="M12 18h1"/><path d="M7 18h1"/>`,
    "flame": `<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>`,
    "flask-conical": `<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2"/><path d="M6.453 15h11.094"/><path d="M8.5 2h7"/>`,
    "folder-open": `<path d="m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2"/>`,
    "gamepad-2": `<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>`,
    "graduation-cap": `<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>`,
    "hard-drive": `<line x1="22" x2="2" y1="12" y2="12"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/><line x1="6" x2="6.01" y1="16" y2="16"/><line x1="10" x2="10.01" y1="16" y2="16"/>`,
    "hash": `<line x1="4" x2="20" y1="9" y2="9"/><line x1="4" x2="20" y1="15" y2="15"/><line x1="10" x2="8" y1="3" y2="21"/><line x1="16" x2="14" y1="3" y2="21"/>`,
    "house": `<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>`,
    "key-round": `<path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"/><circle cx="16.5" cy="7.5" r=".5" fill="currentColor"/>`,
    "library": `<path d="m16 6 4 14"/><path d="M12 6v14"/><path d="M8 8v12"/><path d="M4 4v16"/>`,
    "lightbulb": `<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>`,
    "link": `<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>`,
    "magnet": `<path d="m6 15-4-4 6.75-6.77a7.79 7.79 0 0 1 11 11L13 22l-4-4 6.39-6.36a2.14 2.14 0 0 0-3-3L6 15"/><path d="m5 8 4 4"/><path d="m12 15 4 4"/>`,
    "map": `<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>`,
    "map-pin": `<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>`,
    "menu": `<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>`,
    "microscope": `<path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/>`,
    "monitor": `<rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>`,
    "moon": `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>`,
    "moon-star": `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9"/><path d="M20 3v4"/><path d="M22 5h-4"/>`,
    "mouse": `<rect x="5" y="2" width="14" height="20" rx="7"/><path d="M12 6v4"/>`,
    "notebook-pen": `<path d="M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"/><path d="M2 6h4"/><path d="M2 10h4"/><path d="M2 14h4"/><path d="M2 18h4"/><path d="M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"/>`,
    "package": `<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>`,
    "panel-left-close": `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m16 15-3-3 3-3"/>`,
    "panel-left-open": `<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M9 3v18"/><path d="m14 9 3 3-3 3"/>`,
    "plug": `<path d="M12 22v-5"/><path d="M9 8V2"/><path d="M15 8V2"/><path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8Z"/>`,
    "puzzle": `<path d="M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z"/>`,
    "refresh-cw": `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
    "ruler": `<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/><path d="m14.5 12.5 2-2"/><path d="m11.5 9.5 2-2"/><path d="m8.5 6.5 2-2"/><path d="m17.5 15.5 2-2"/>`,
    "search": `<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>`,
    "settings": `<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>`,
    "shield": `<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>`,
    "sliders-horizontal": `<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/>`,
    "spline": `<circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M5 17A12 12 0 0 1 17 5"/>`,
    "square": `<rect width="18" height="18" x="3" y="3" rx="2"/>`,
    "target": `<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>`,
    "telescope": `<path d="m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"/><path d="m13.56 11.747 4.332-.924"/><path d="m16 21-3.105-6.21"/><path d="M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"/><path d="m6.158 8.633 1.114 4.456"/><path d="m8 21 3.105-6.21"/><circle cx="12" cy="13" r="2"/>`,
    "thermometer": `<path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>`,
    "triangle-alert": `<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>`,
    "user": `<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>`,
    "video": `<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>`,
    "wrench": `<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>`,
    "x": `<path d="M18 6 6 18"/><path d="m6 6 12 12"/>`,
    "zap": `<path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/>`,
  };


  const iconSvgMarkup = (name, extraClass = "") => {
    const inner = COURSE_ICONS[name];
    if (!inner) return "";
    const className = extraClass ? `course-icon lucide ${extraClass}` : "course-icon lucide";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${className}" aria-hidden="true">${inner}</svg>`;
  };
  const paintIcons = root => {
    (root || document).querySelectorAll("i[data-lucide]").forEach(el => {
      const name = el.getAttribute("data-lucide");
      const inner = COURSE_ICONS[name];
      if (!inner) return;
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("fill", "none");
      svg.setAttribute("stroke", "currentColor");
      svg.setAttribute("stroke-width", "2");
      svg.setAttribute("stroke-linecap", "round");
      svg.setAttribute("stroke-linejoin", "round");
      svg.setAttribute("aria-hidden", "true");
      const className = el.getAttribute("class") || "course-icon";
      svg.setAttribute("class", className.includes("lucide") ? className : `${className} lucide`);
      svg.innerHTML = inner;
      el.replaceWith(svg);
    });
  };
  const refreshIcons = (root = document) => paintIcons(root);
  const iconMarkup = (name, extraClass = "") => iconSvgMarkup(name, extraClass);

  main.id ||= "main-content";
  main.tabIndex = -1;
  html.dataset.sharedNavigation = "true";

  const KEYPOINT_SPLIT = /(?=[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳])/;
  const normalizeSectionKeypoints = root => {
    (root || document).querySelectorAll(".section-keypoints").forEach(box => {
      if (box.querySelector(":scope > span")) return;
      const heading = box.querySelector(":scope > strong");
      const chunks = [];
      [...box.childNodes].forEach(node => {
        if (heading && node === heading) return;
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent.replace(/\s+/g, " ").trim();
          if (text) chunks.push(text);
          return;
        }
        if (node.nodeType === Node.ELEMENT_NODE) chunks.push(node.textContent.replace(/\s+/g, " ").trim());
      });
      const joined = chunks.filter(Boolean).join(" ").trim();
      if (!joined) return;
      const items = joined.split(KEYPOINT_SPLIT).map(item => item.trim()).filter(Boolean);
      if (items.length < 2) return;
      [...box.childNodes].forEach(node => {
        if (!(heading && node === heading)) node.remove();
      });
      items.forEach(item => {
        const span = document.createElement("span");
        span.textContent = item;
        box.append(span);
      });
    });
  };
  normalizeSectionKeypoints(main);

  if (!document.querySelector(".skip-link")) {
    const skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = `#${main.id}`;
    skip.textContent = "跳到主要內容";
    document.body.prepend(skip);
  }

  const progress = document.createElement("div");
  progress.className = "reading-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  document.body.prepend(progress);
  const progressBar = progress.firstElementChild;
  let progressTicking = false;
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    progressBar.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    progressTicking = false;
  };
  addEventListener("scroll", () => {
    if (!progressTicking) {
      progressTicking = true;
      requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  updateProgress();

  if (sidebar) {
    sidebar.id ||= "chapter-sidebar";
    const menu = document.createElement("button");
    menu.type = "button";
    menu.className = "mobile-menu-button";
    menu.setAttribute("aria-controls", sidebar.id);
    menu.setAttribute("aria-expanded", "false");
    menu.setAttribute("aria-label", "開啟本章目錄");
    menu.innerHTML = iconMarkup("menu");
    const overlay = document.createElement("button");
    overlay.type = "button";
    overlay.className = "sidebar-overlay";
    overlay.setAttribute("aria-label", "關閉本章目錄");
    document.body.prepend(overlay);
    document.body.prepend(menu);

    const setMenu = open => {
      sidebar.classList.toggle("open", open);
      overlay.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "關閉本章目錄" : "開啟本章目錄");
      menu.innerHTML = iconMarkup(open ? "x" : "menu");
    };
    menu.addEventListener("click", () => setMenu(!sidebar.classList.contains("open")));
    overlay.addEventListener("click", () => setMenu(false));
    sidebar.addEventListener("click", event => {
      if (event.target.closest("a") && matchMedia("(max-width: 1024px)").matches) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setMenu(false);
    });

    // Desktop: hide/show the fixed sidebar. Hidden on narrow viewports via CSS.
    let collapse = document.querySelector(".sidebar-collapse-button");
    if (!collapse) {
      collapse = document.createElement("button");
      collapse.type = "button";
      collapse.className = "sidebar-collapse-button";
      collapse.setAttribute("aria-controls", sidebar.id);
      document.body.prepend(collapse);
    }
    const COLLAPSE_KEY = "courseSidebarCollapsed";
    const readCollapsed = () => {
      try {
        if (localStorage.getItem(COLLAPSE_KEY) === "true") return true;
        // Prefer the shared key, but honor the older calculus-only preference.
        if (localStorage.getItem("calcSidebarCollapsed") === "true") return true;
      } catch (_) {}
      return false;
    };
    const syncCollapsed = collapsed => {
      document.body.classList.toggle("sidebar-collapsed", collapsed);
      collapse.setAttribute("aria-expanded", String(!collapsed));
      collapse.setAttribute("aria-label", collapsed ? "顯示側欄" : "隱藏側欄");
      collapse.title = collapsed ? "顯示側欄" : "隱藏側欄";
      collapse.innerHTML = iconMarkup(collapsed ? "panel-left-open" : "panel-left-close");
    };
    syncCollapsed(readCollapsed());
    collapse.addEventListener("click", () => {
      const next = !document.body.classList.contains("sidebar-collapsed");
      syncCollapsed(next);
      try {
        localStorage.setItem(COLLAPSE_KEY, String(next));
        localStorage.removeItem("calcSidebarCollapsed");
      } catch (_) {}
    });
  }

  const buildChapterPager = () => {
    const isConcept = main.dataset.contentKind === "concept";
    const labels = isConcept
      ? {
          previous: "← 上一個概念",
          next: "下一個概念 →",
          first: "沒有上一個概念",
          last: "沒有下一個概念",
          aria: "概念導覽"
        }
      : {
          previous: "← 上一章",
          next: "下一章 →",
          first: "已是第一章",
          last: "已是最後一章",
          aria: "章節導覽"
        };
    const makeItem = (href, label, direction, fallback) => {
      const item = href ? document.createElement("a") : document.createElement("span");
      if (href) item.href = href;
      else item.setAttribute("aria-disabled", "true");
      const directionLabel = document.createElement("span");
      directionLabel.textContent = direction;
      const title = document.createElement("strong");
      title.textContent = label || fallback;
      item.append(directionLabel, title);
      return item;
    };
    if (!main.dataset.chapterTitle) return;
    main.querySelectorAll(":scope > .chapter-pager").forEach(item => item.remove());
    const pager = document.createElement("nav");
    pager.className = "chapter-pager";
    pager.setAttribute("aria-label", labels.aria);
    pager.append(
      makeItem(main.dataset.prevHref, main.dataset.prevLabel, labels.previous, labels.first),
      makeItem(main.dataset.nextHref, main.dataset.nextLabel, labels.next, labels.last)
    );
    main.append(pager);
  };
  buildChapterPager();

  document.querySelectorAll("table").forEach(table => {
    if (table.closest(".table-scroll")) return;
    const wrapper = document.createElement("div");
    wrapper.className = "table-scroll";
    wrapper.tabIndex = 0;
    wrapper.setAttribute("role", "region");
    wrapper.setAttribute("aria-label", "可橫向捲動的表格");
    table.before(wrapper);
    wrapper.append(table);
  });
  document.querySelectorAll(".eq").forEach(equation => {
    equation.tabIndex = 0;
    equation.setAttribute("role", "region");
    equation.setAttribute("aria-label", "可橫向捲動的方程式");
  });

  const tocLinks = [...document.querySelectorAll('.toc a[href^="#"], .sidebar .nsub a[href^="#"]')];
  const tocLinkById = new Map();
  const sections = [];
  tocLinks.forEach(link => {
    let id = "";
    try { id = decodeURIComponent(link.hash.slice(1)); } catch (_) { return; }
    if (!id || tocLinkById.has(id)) return;
    const section = document.getElementById(id);
    if (!section) return;
    tocLinkById.set(id, link);
    sections.push(section);
  });
  /* ── 閱讀聚焦 (html[data-focus="on"]) ── */

  const focusSections = [...main.querySelectorAll(":scope > section[id]")];
  const FOCUS_REVEAL_SELECTOR = ":scope > p, :scope > ul, :scope > ol, :scope > blockquote";
  const revealState = new Map();

  const focusProgress = document.createElement("div");
  focusProgress.className = "focus-progress";
  focusProgress.setAttribute("aria-live", "polite");
  focusProgress.innerHTML = `
    <div class="focus-progress__status"></div>
    <div class="focus-progress__actions">
      <button type="button" data-focus-reveal="next" title="快捷鍵：] 或 N">逐段／下一段</button>
      <button type="button" data-focus-reveal="section">顯示本節</button>
      <button type="button" data-focus-reveal="all">顯示全部</button>
      <button type="button" data-focus-ruler-toggle>隱藏閱讀尺</button>
    </div>
    <p class="focus-progress__hint">預設顯示全文。按「逐段／下一段」才開始一次一段。閱讀尺可在此或閱讀設定開關。</p>`;
  const focusProgressStatus = focusProgress.querySelector(".focus-progress__status");
  const focusRevealNextBtn = focusProgress.querySelector('[data-focus-reveal="next"]');
  const focusRevealSectionBtn = focusProgress.querySelector('[data-focus-reveal="section"]');
  const focusRulerToggleBtn = focusProgress.querySelector("[data-focus-ruler-toggle]");
  const chapterHeader = main.querySelector(".chapter-header");
  if (chapterHeader) chapterHeader.append(focusProgress);

  const focusRuler = document.createElement("div");
  focusRuler.className = "focus-ruler";
  focusRuler.setAttribute("aria-hidden", "true");
  document.body.append(focusRuler);

  if (sidebar && !sidebar.querySelector(".sidebar-mini-toggle")) {
    const miniToggle = document.createElement("button");
    miniToggle.type = "button";
    miniToggle.className = "sidebar-mini-toggle";
    miniToggle.setAttribute("aria-label", "展開章節目錄");
    miniToggle.setAttribute("aria-expanded", "false");
    miniToggle.innerHTML = iconMarkup("book-open");
    sidebar.prepend(miniToggle);
    miniToggle.addEventListener("click", event => {
      event.stopPropagation();
      sidebar.classList.toggle("focus-expanded");
      miniToggle.setAttribute("aria-expanded", String(sidebar.classList.contains("focus-expanded")));
    });
    sidebar.addEventListener("click", event => {
      if (event.target.closest("a[href^='#']")) sidebar.classList.remove("focus-expanded");
    });
  }

  const collectRevealBlocks = section => [...section.querySelectorAll(FOCUS_REVEAL_SELECTOR)]
    .filter(block => !block.closest("details, .example, .formula-card, .problem-card, .self-check-item"));

  const ensureRevealState = section => {
    if (!section) return null;
    let state = revealState.get(section);
    if (!state) {
      const blocks = collectRevealBlocks(section);
      state = { blocks, shown: blocks.length, paced: false };
      revealState.set(section, state);
    }
    return state;
  };

  const applyRevealState = section => {
    const state = ensureRevealState(section);
    if (!state) return;
    state.blocks.forEach((block, index) => {
      block.classList.toggle("focus-reveal-pending", state.paced && index >= state.shown);
    });
  };

  const clearRevealState = () => {
    revealState.forEach(state => {
      state.blocks.forEach(block => block.classList.remove("focus-reveal-pending"));
    });
    revealState.clear();
    main.querySelectorAll(".focus-reveal-pending").forEach(block => block.classList.remove("focus-reveal-pending"));
  };

  const prepareFocusReveal = () => {
    clearRevealState();
    focusSections.forEach(section => {
      ensureRevealState(section);
      applyRevealState(section);
    });
  };

  const startPaceCurrentSection = () => {
    if (!focusCurrent) return;
    const state = ensureRevealState(focusCurrent);
    if (!state || !state.blocks.length) return;
    state.paced = true;
    state.shown = 1;
    applyRevealState(focusCurrent);
    state.blocks[0]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    updateFocusProgress();
  };

  const revealNextBlock = () => {
    if (!focusCurrent) return false;
    const state = ensureRevealState(focusCurrent);
    if (!state || !state.blocks.length) return false;
    if (!state.paced) {
      startPaceCurrentSection();
      return true;
    }
    if (state.shown >= state.blocks.length) return false;
    state.shown += 1;
    applyRevealState(focusCurrent);
    const revealed = state.blocks[state.shown - 1];
    revealed?.scrollIntoView({ block: "nearest", behavior: "smooth" });
    updateFocusProgress();
    return true;
  };

  const revealCurrentSection = () => {
    if (!focusCurrent) return;
    const state = ensureRevealState(focusCurrent);
    if (!state) return;
    state.paced = false;
    state.shown = state.blocks.length;
    applyRevealState(focusCurrent);
    updateFocusProgress();
  };

  const revealAllSections = () => {
    focusSections.forEach(section => {
      const state = ensureRevealState(section);
      if (!state) return;
      state.paced = false;
      state.shown = state.blocks.length;
      applyRevealState(section);
    });
    updateFocusProgress();
  };

  let focusCurrent = null;
  const setFocusCurrent = candidate => {
    if (!candidate || candidate === focusCurrent) return;
    focusCurrent?.classList.remove("focus-current");
    candidate.classList.add("focus-current");
    focusCurrent = candidate;
    if (html.dataset.focus === "on") applyRevealState(focusCurrent);
    updateFocusProgress();
  };

  let focusProgressTicking = false;
  const updateFocusProgress = () => {
    const isOn = html.dataset.focus === "on";
    focusProgress.toggleAttribute("hidden", !isOn);
    const rulerOn = isOn && html.dataset.ruler === "on";
    focusRuler.hidden = !rulerOn;
    if (focusRulerToggleBtn) {
      focusRulerToggleBtn.hidden = !isOn;
      focusRulerToggleBtn.textContent = rulerOn ? "隱藏閱讀尺" : "顯示閱讀尺";
      focusRulerToggleBtn.setAttribute("aria-pressed", String(rulerOn));
    }
    if (!isOn) {
      focusProgressTicking = false;
      return;
    }
    const total = focusSections.length;
    const index = focusCurrent ? focusSections.indexOf(focusCurrent) + 1 : 0;
    const max = document.documentElement.scrollHeight - innerHeight;
    const pct = max > 0 ? Math.round(Math.min(1, Math.max(0, scrollY / max)) * 100) : 0;
    const state = focusCurrent ? ensureRevealState(focusCurrent) : null;
    const shown = state?.shown || 0;
    const blocks = state?.blocks.length || 0;
    const paced = Boolean(state?.paced);
    const revealLabel = blocks && paced
      ? ` · 逐段 <strong>${Math.min(shown, blocks)} / ${blocks}</strong>`
      : blocks
        ? ` · 本節 ${blocks} 段全文`
        : "";
    focusProgressStatus.innerHTML = `<strong>第 ${index} / ${total} 節</strong> · 已讀 ${pct}%${revealLabel}`;
    const done = !blocks || (paced && shown >= blocks);
    if (focusRevealNextBtn) {
      focusRevealNextBtn.disabled = Boolean(paced && done);
      focusRevealNextBtn.textContent = paced ? "下一段" : "逐段／下一段";
    }
    if (focusRevealSectionBtn) focusRevealSectionBtn.disabled = !paced;
    focusProgressTicking = false;
  };

  if (focusSections[0]) setFocusCurrent(focusSections[0]);

  focusProgress.addEventListener("click", event => {
    const action = event.target.closest("[data-focus-reveal]")?.dataset.focusReveal;
    if (!action || html.dataset.focus !== "on") return;
    if (action === "next") revealNextBlock();
    if (action === "section") revealCurrentSection();
    if (action === "all") revealAllSections();
  });

  const focusRulerLineHeight = () => {
    const bodyStyle = getComputedStyle(document.body);
    const line = Number.parseFloat(bodyStyle.lineHeight);
    const size = Number.parseFloat(bodyStyle.fontSize) || 16;
    return (Number.isFinite(line) ? line : size * 1.78) * 2.6;
  };
  let focusRulerY = Math.round(innerHeight * 0.42);
  const placeFocusRuler = y => {
    const height = focusRulerLineHeight();
    focusRulerY = Math.min(innerHeight - height / 2, Math.max(height / 2, y));
    focusRuler.style.height = `${height}px`;
    focusRuler.style.top = `${focusRulerY}px`;
  };
  placeFocusRuler(focusRulerY);

  const focusEditableTarget = target => {
    const element = target instanceof Element ? target : null;
    if (!element) return false;
    if (element.isContentEditable) return true;
    return Boolean(element.closest("input, textarea, select, option, [contenteditable='true'], .reader-panel, .display-settings-dialog"));
  };

  const onFocusPointerMove = event => {
    if (html.dataset.focus !== "on" || html.dataset.ruler !== "on" || matchMedia("(max-width: 1024px)").matches) return;
    placeFocusRuler(event.clientY);
  };
  const onFocusScroll = () => {
    if (!focusProgressTicking) {
      focusProgressTicking = true;
      requestAnimationFrame(updateFocusProgress);
    }
  };
  const onFocusResize = () => {
    placeFocusRuler(focusRulerY);
    updateFocusProgress();
  };
  let focusChromeBound = false;
  const bindFocusChrome = on => {
    if (on && !focusChromeBound) {
      addEventListener("mousemove", onFocusPointerMove, { passive: true });
      addEventListener("scroll", onFocusScroll, { passive: true });
      addEventListener("resize", onFocusResize);
      focusChromeBound = true;
    } else if (!on && focusChromeBound) {
      removeEventListener("mousemove", onFocusPointerMove);
      removeEventListener("scroll", onFocusScroll);
      removeEventListener("resize", onFocusResize);
      focusChromeBound = false;
    }
  };

  addEventListener("keydown", event => {
    if (html.dataset.focus !== "on" || focusEditableTarget(event.target)) return;
    if (event.altKey && (event.key === "ArrowDown" || event.key === "ArrowUp")) {
      if (html.dataset.ruler !== "on") return;
      event.preventDefault();
      const step = focusRulerLineHeight() * 0.45;
      placeFocusRuler(focusRulerY + (event.key === "ArrowDown" ? step : -step));
      return;
    }
    if (event.key === "]" || event.key === "n" || event.key === "N") {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      event.preventDefault();
      if (!revealNextBlock()) revealCurrentSection();
    }
  });

  const syncFocusMode = isOn => {
    bindFocusChrome(isOn);
    if (isOn) {
      prepareFocusReveal();
      if (!focusCurrent && focusSections[0]) setFocusCurrent(focusSections[0]);
      placeFocusRuler(focusRulerY);
    } else {
      clearRevealState();
      sidebar?.classList.remove("focus-expanded");
    }
    updateFocusProgress();
  };


  const storageKey = "learning-portal-reading-preferences";
  const defaults = { theme: "light", font: "medium", width: "wide", focus: "off", ruler: "on", contentLang: "zh" };
  const labels = {
    theme: { light: "淺色", dark: "深色" },
    font: { small: "小字", medium: "中字", large: "大字" },
    width: { narrow: "窄版", medium: "中版", wide: "寬版" },
    focus: { off: "一般版面", on: "閱讀聚焦" },
    ruler: { off: "閱讀尺關", on: "閱讀尺開" },
    contentLang: { zh: "中文", en: "English" },
  };
  const bilingualPage = html.dataset.bilingual === "true";
  let preferences = { ...defaults };
  try { preferences = { ...preferences, ...JSON.parse(localStorage.getItem(storageKey) || "{}") }; } catch (_) {}
  if (preferences.focus !== "on" && preferences.focus !== "off") preferences.focus = defaults.focus;
  if (preferences.ruler !== "on" && preferences.ruler !== "off") preferences.ruler = defaults.ruler;
  if (preferences.contentLang !== "en" && preferences.contentLang !== "zh") preferences.contentLang = defaults.contentLang;

  let panel = document.querySelector(".reader-panel");
  let readerToggle = document.querySelector(".reader-toggle");
  if (!panel) {
    panel = document.createElement("section");
    panel.className = "reader-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "閱讀設定");
    panel.innerHTML = `
      <h2>閱讀設定</h2><p class="reader-current"></p>
      ${preferenceGroup("主題", "theme", [["light","淺色"],["dark","深色"]])}
      ${preferenceGroup("字體", "font", [["small","小"],["medium","中"],["large","大"]])}
      ${preferenceGroup("閱讀寬度", "width", [["narrow","窄"],["medium","中"],["wide","寬"]])}
      ${bilingualPage ? preferenceGroup("教材語言", "contentLang", [["zh","中文"],["en","English"]]) : ""}
      ${preferenceGroup("閱讀聚焦", "focus", [["off","關"],["on","開"]])}
      ${preferenceGroup("閱讀尺", "ruler", [["off","關"],["on","開"]])}
      <button class="reader-display-settings" type="button">顯示內容設定</button>
      <button class="reader-reset" type="button">重設閱讀設定</button>`;
    document.body.append(panel);
  }
  if (!readerToggle) {
    readerToggle = document.createElement("button");
    readerToggle.type = "button";
    readerToggle.className = "reader-toggle";
    readerToggle.setAttribute("aria-label", "開啟閱讀設定");
    readerToggle.setAttribute("aria-expanded", "false");
    readerToggle.innerHTML = iconMarkup("settings");
    document.body.append(readerToggle);
  }

  function preferenceGroup(title, preference, options) {
    return `<div class="reader-group"><strong>${title}</strong><div class="reader-options">${options.map(([value,label]) => `<button type="button" data-pref="${preference}" data-value="${value}">${label}</button>`).join("")}</div></div>`;
  }
  function applyPreferences() {
    const wasFocus = html.dataset.focus === "on";
    html.dataset.theme = preferences.theme;
    html.dataset.font = preferences.font;
    html.dataset.width = preferences.width;
    if (preferences.focus === "on") html.dataset.focus = "on";
    else delete html.dataset.focus;
    if (preferences.ruler === "on") html.dataset.ruler = "on";
    else delete html.dataset.ruler;
    if (bilingualPage) {
      html.dataset.contentLang = preferences.contentLang === "en" ? "en" : "zh";
      html.lang = preferences.contentLang === "en" ? "en" : "zh-TW";
    } else {
      delete html.dataset.contentLang;
    }
    const isFocus = html.dataset.focus === "on";
    if (wasFocus !== isFocus) syncFocusMode(isFocus);
    else updateFocusProgress();
    panel.querySelectorAll("[data-pref]").forEach(button => button.setAttribute("aria-pressed", String(preferences[button.dataset.pref] === button.dataset.value)));
    const current = panel.querySelector(".reader-current");
    if (current) {
      const rulerLabel = preferences.focus === "on" ? ` · ${labels.ruler[preferences.ruler]}` : "";
      const langLabel = bilingualPage ? ` · ${labels.contentLang[preferences.contentLang]}` : "";
      current.textContent = `${labels.theme[preferences.theme]} · ${labels.font[preferences.font]} · ${labels.width[preferences.width]} · ${labels.focus[preferences.focus]}${rulerLabel}${langLabel}`;
    }
    try { localStorage.setItem(storageKey, JSON.stringify(preferences)); } catch (_) {}
  }
  applyPreferences();
  syncFocusMode(html.dataset.focus === "on");
  focusProgress.addEventListener("click", event => {
    if (!event.target.closest("[data-focus-ruler-toggle]")) return;
    preferences.ruler = preferences.ruler === "on" ? "off" : "on";
    applyPreferences();
  });

  document.addEventListener("click", event => {
    const action = event.target.closest("[data-action]")?.dataset.action;
    if (!action) return;
    if (action === "expand-details") document.querySelectorAll("main details").forEach(item => { item.open = true; });
    if (action === "collapse-details") document.querySelectorAll("main details").forEach(item => { item.open = false; });
    if (action === "toggle-theme") {
      preferences.theme = preferences.theme === "dark" ? "light" : "dark";
      applyPreferences();
    }
  });
  panel.addEventListener("click", event => {
    const button = event.target.closest("[data-pref]");
    if (button) {
      preferences[button.dataset.pref] = button.dataset.value;
      applyPreferences();
    }
    if (event.target.closest(".reader-reset")) {
      preferences = { ...defaults };
      applyPreferences();
    }
  });
  readerToggle.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    readerToggle.setAttribute("aria-expanded", String(!panel.hidden));
  });


  const displayStorageKey = "learning-portal-display-preferences-v1";
  const displayGroups = {
    orientation: { label: "章前引導", description: "章前預覽、學習目標、先備知識與推理地圖" },
    keypoints: { label: "重點與摘要", description: "本節重點、核心概念、章末摘要與常見錯誤" },
    formulas: { label: "公式與推導", description: "核心公式、方程式、完整推導與證明", groups: ["formula", "derivation"] },
    examples: { label: "例題與案例", description: "示範計算、例題與案例研究", groups: ["example"] },
    visuals: { label: "圖片與圖解", description: "課本圖、示意圖、SVG 與心智圖", groups: ["visual"] },
    tables: { label: "表格與參考資料", description: "比較表、常數表與資料表", groups: ["table"] },
    insights: { label: "補充提示", description: "物理直覺、深入說明與一般補充", groups: ["insight", "supplemental"] },
    practice: { label: "練習與自我檢測", description: "練習題、概念診斷與答案", groups: ["practice"] },
    models: { label: "互動模型", description: "可操作的視覺化模型", groups: ["model"] },
    resources: { label: "延伸閱讀", description: "延伸資源與跨章參考", groups: ["resource"] },
    source: { label: "內容來源", description: "原書、作者、頁碼與詳細來源", groups: ["source"] },
  };
  Object.entries(displayGroups).forEach(([key, item]) => { item.groups ||= [key]; });
  const displayDefaults = {
    orientation: true,
    keypoints: true,
    formulas: true,
    examples: true,
    visuals: true,
    tables: true,
    insights: true,
    practice: true,
    models: true,
    resources: false,
    source: false,
  };
  const displayPresets = {
    standard: displayDefaults,
    focus: { ...displayDefaults, insights: false, examples: false, tables: false, practice: false, models: false, resources: false, source: false },
    complete: Object.fromEntries(Object.keys(displayDefaults).map(key => [key, true])),
  };
  let displayPreferences = { ...displayDefaults };
  try {
    const stored = JSON.parse(localStorage.getItem(displayStorageKey) || "{}");
    Object.keys(displayDefaults).forEach(key => {
      if (typeof stored[key] === "boolean") displayPreferences[key] = stored[key];
    });
  } catch (_) {}

  const markDisplayGroup = (element, group) => {
    if (!element || element.dataset.displayGroup || element.closest("[data-display-group]")) return false;
    element.dataset.displayGroup = group;
    return true;
  };
  const summaryLooksLikeQuestion = element => /^(?:題\s*\d+|\d+[.、]|自我檢測|概念診斷)/.test(element.querySelector("summary")?.textContent?.trim() || "");
  const classifyDisplayContent = () => {
    main.querySelectorAll(".chapter-header .tag").forEach(tag => {
      const text = tag.textContent.trim();
      if (!text.includes("·") || !/(?:OpenStax|Volume|Chapter|\bCh\s*\d)/i.test(text)) return;
      const [chapterLabel, ...sourceParts] = text.split("·");
      tag.textContent = chapterLabel.trim();
      const source = document.createElement("span");
      source.className = "chapter-source-inline";
      source.textContent = sourceParts.join("·").trim();
      source.dataset.displayGroup = "source";
      tag.after(source);
    });

    // Order matters: first successful mark wins (skip if already grouped or nested).
    const classificationPasses = [
      ["model", "[data-model-host], .model-host"],
      ["orientation", ":scope > section#preview, :scope > section.chapter-preview, :scope > section.prerequisite, :scope > section[id^='prereq'], .chapter-preview, .core-question, .learning-objectives, .prerequisite, .reasoning-map, .reasoning-path"],
      ["keypoints", ":scope > section#summary, :scope > section#common-mistakes, :scope > section.chapter-summary, :scope > section.common-mistakes, .section-keypoints, .key-concept-list, .chapter-summary, .common-mistakes"],
      ["resource", ":scope > section#extras, :scope > section.further-reading, .further-reading, .resource-list, .cross-reference"],
      ["practice", "#self-check, :scope > section.self-check, .self-check-item, .problem-card, details.problem-statement"],
      ["example", "details.example, .example-panel"],
      ["supplemental", ".deep-dive, .inline-note"],
      ["warning", ".callout-warn"],
      ["insight", ".callout"],
      ["formula", ".formula-card, .eq"],
      ["visual", "figure, svg, .figure-grid, .content-diagram, .diagram, .mindmap, .mindmap-wrap"],
      ["source", ".chapter-meta"],
    ];
    classificationPasses.forEach(([group, selector]) => {
      main.querySelectorAll(selector).forEach(element => markDisplayGroup(element, group));
    });
    main.querySelectorAll("details.derive").forEach(element => {
      markDisplayGroup(element, summaryLooksLikeQuestion(element) ? "practice" : "derivation");
    });
    main.querySelectorAll("table, .structure-table, .data-table").forEach(element => {
      markDisplayGroup(element.closest(".table-scroll") || element, "table");
    });
    main.querySelectorAll(".chapter-header > p:not(.chapter-subtitle), .chapter-header > div:not(.tag):not(.chapter-meta)").forEach(element => {
      if (/(?:OpenStax|原文(?:頁碼|作者)|\bpp?\.\s*\d|Volume\s+\d|Chapter\s+\d)/i.test(element.textContent)) markDisplayGroup(element, "source");
    });
    main.querySelectorAll("details").forEach(element => markDisplayGroup(element, "supplemental"));

    const classificationTargets = main.querySelectorAll("details, figure, table, svg, [data-model-host], .model-host, .callout, .callout-warn, .formula-card, .eq, .chapter-meta, section#preview, section#summary, section#common-mistakes, section#self-check, section#extras");
    const unclassified = [...classificationTargets].filter(element => !element.closest("[data-display-group]"));
    main.dataset.displayClassification = unclassified.length ? "incomplete" : "complete";
    main.dataset.displayUnclassified = String(unclassified.length);
  };
  classifyDisplayContent();

  let displayDialog = document.querySelector(".display-settings-dialog");
  if (!displayDialog) {
    displayDialog = document.createElement("dialog");
    displayDialog.className = "display-settings-dialog";
    displayDialog.setAttribute("aria-labelledby", "display-settings-title");
    displayDialog.innerHTML = `
      <form method="dialog" class="display-settings-form">
        <div class="display-settings-header">
          <div><h2 id="display-settings-title">顯示內容設定</h2><p>選擇閱讀時要保留的內容。主要內容與重要警告會固定顯示。</p></div>
          <button class="display-settings-close" value="close" aria-label="關閉顯示內容設定">×</button>
        </div>
        <fieldset class="display-presets"><legend>快速模式</legend>
          <button type="button" data-display-preset="standard">標準</button>
          <button type="button" data-display-preset="focus">專注版面</button>
          <button type="button" data-display-preset="complete">完整</button>
        </fieldset>
        <fieldset class="display-options"><legend>自訂顯示</legend>
          <label class="display-option display-option--locked"><input type="checkbox" checked disabled><span><strong>主要內容</strong><small>章節標題、正文與基本結構</small></span></label>
          ${Object.entries(displayGroups).map(([key, item]) => `<label class="display-option"><input type="checkbox" data-display-option="${key}"><span><strong>${item.label}</strong><small>${item.description}</small></span></label>`).join("")}
          <label class="display-option display-option--locked"><input type="checkbox" checked disabled><span><strong>重要警告</strong><small>限制條件與重要概念提醒固定顯示</small></span></label>
        </fieldset>
        <div class="display-settings-actions"><button type="button" data-display-reset>恢復預設</button><button class="display-settings-done" value="close">完成</button></div>
      </form>`;
    document.body.append(displayDialog);
  }

  const groupVisibility = () => {
    const visibility = { warning: true };
    Object.entries(displayGroups).forEach(([key, item]) => item.groups.forEach(group => { visibility[group] = displayPreferences[key]; }));
    return visibility;
  };
  const syncDisplayControls = () => {
    displayDialog.querySelectorAll("[data-display-option]").forEach(input => {
      input.checked = displayPreferences[input.dataset.displayOption];
    });
    displayDialog.querySelectorAll("[data-display-preset]").forEach(button => {
      const preset = displayPresets[button.dataset.displayPreset];
      const active = Object.keys(displayDefaults).every(key => displayPreferences[key] === preset[key]);
      button.setAttribute("aria-pressed", String(active));
    });
  };
  const openDisplayDialog = () => {
    panel.hidden = true;
    readerToggle.setAttribute("aria-expanded", "false");
    syncDisplayControls();
    if (!displayDialog.open) displayDialog.showModal();
  };
  const displayRootForTarget = target => target?.closest?.("[data-display-group]") || null;
  const syncDisplayNavigation = () => {
    document.querySelectorAll('.sidebar a[href^="#"]').forEach(anchor => {
      let target = null;
      try { target = document.getElementById(decodeURIComponent(anchor.hash.slice(1))); } catch (_) {}
      const root = displayRootForTarget(target);
      const item = anchor.closest("li, .nsub") || anchor;
      item.hidden = Boolean(root?.hidden);
    });
    document.querySelectorAll(".sidebar .toc > .ns").forEach(label => {
      let sibling = label.nextElementSibling;
      let hasVisibleItem = false;
      while (sibling && !sibling.classList.contains("ns")) {
        if (!sibling.hidden) hasVisibleItem = true;
        sibling = sibling.nextElementSibling;
      }
      label.hidden = !hasVisibleItem;
    });
  };
  const clearHashReveal = () => {
    document.querySelectorAll("[data-display-hash-reveal]").forEach(element => delete element.dataset.displayHashReveal);
    document.querySelectorAll(".display-reveal-notice").forEach(element => element.remove());
  };
  const revealHashTarget = () => {
    if (!location.hash || location.hash.length < 2) return;
    let target = null;
    try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (_) {}
    const root = displayRootForTarget(target);
    if (!target || !root?.hidden) return;
    root.hidden = false;
    root.dataset.displayHashReveal = "true";
    const notice = document.createElement("div");
    notice.className = "display-reveal-notice";
    notice.setAttribute("role", "status");
    const message = document.createElement("p");
    message.textContent = "此區塊目前依顯示設定隱藏，已為這個連結暫時顯示。";
    const action = document.createElement("button");
    action.type = "button";
    action.textContent = "調整顯示設定";
    action.addEventListener("click", openDisplayDialog);
    notice.append(message, action);
    const heading = root.querySelector(":scope > h2, :scope > h3");
    if (heading) heading.after(notice);
    else root.prepend(notice);
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  };
  const applyDisplayPreferences = ({ includeModels = document.readyState === "complete", persist = true, syncControls = true } = {}) => {
    clearHashReveal();
    const visibility = groupVisibility();
    document.querySelectorAll("[data-display-group]").forEach(element => {
      const group = element.dataset.displayGroup;
      if (group === "model" && !includeModels) return;
      element.hidden = visibility[group] === false;
    });
    if (persist) {
      try { localStorage.setItem(displayStorageKey, JSON.stringify(displayPreferences)); } catch (_) {}
    }
    if (syncControls) syncDisplayControls();
    revealHashTarget();
    syncDisplayNavigation();
  };
  applyDisplayPreferences({ includeModels: false });
  addEventListener("load", () => applyDisplayPreferences({ includeModels: true, persist: false }), { once: true });
  addEventListener("hashchange", () => {
    applyDisplayPreferences({ includeModels: true, persist: false, syncControls: false });
  });

  panel.querySelector(".reader-display-settings")?.addEventListener("click", openDisplayDialog);
  displayDialog.addEventListener("click", event => {
    const presetButton = event.target.closest("[data-display-preset]");
    if (presetButton) {
      displayPreferences = { ...displayPresets[presetButton.dataset.displayPreset] };
      applyDisplayPreferences();
      return;
    }
    if (event.target.closest("[data-display-reset]")) {
      displayPreferences = { ...displayDefaults };
      applyDisplayPreferences();
    }
  });
  displayDialog.addEventListener("change", event => {
    const input = event.target.closest("[data-display-option]");
    if (!input) return;
    displayPreferences[input.dataset.displayOption] = input.checked;
    applyDisplayPreferences();
  });

  const learningStorageKey = "learning-portal-progress-v1";
  const subjectMatch = location.pathname.match(/\/subjects\/([^/]+)/);
  const pagePath = subjectMatch
    ? `subjects/${subjectMatch[1]}${location.pathname.split(`/subjects/${subjectMatch[1]}`)[1]}`
    : location.pathname.replace(/^\//, "");
  let learningProgress = { version: 1, recent: null, pages: {} };
  try {
    const stored = JSON.parse(localStorage.getItem(learningStorageKey) || "{}");
    learningProgress = {
      version: 1,
      recent: stored.recent || null,
      pages: stored.pages && typeof stored.pages === "object" ? stored.pages : {},
    };
  } catch (_) {}

  const saveLearningProgress = () => {
    try { localStorage.setItem(learningStorageKey, JSON.stringify(learningProgress)); } catch (_) {}
  };
  let progressSaveTimer = 0;
  const scheduleLearningProgressSave = () => {
    if (progressSaveTimer) clearTimeout(progressSaveTimer);
    progressSaveTimer = setTimeout(() => {
      progressSaveTimer = 0;
      saveLearningProgress();
    }, 400);
  };
  const flushLearningProgressSave = () => {
    if (!progressSaveTimer) return;
    clearTimeout(progressSaveTimer);
    progressSaveTimer = 0;
    saveLearningProgress();
  };
  addEventListener("pagehide", flushLearningProgressSave);
  addEventListener("beforeunload", flushLearningProgressSave);
  const chapterTitle = main.dataset.chapterTitle;
  const pageState = learningProgress.pages[pagePath] || {
    title: chapterTitle || document.title,
    subject: subjectMatch?.[1] || "",
    lastSection: "",
    lastSectionTitle: "",
    selfChecks: {},
  };
  pageState.selfChecks ||= {};
  learningProgress.pages[pagePath] = pageState;

  const updateRecent = (sectionId = "", sectionTitle = "") => {
    if (!chapterTitle || !subjectMatch) return;
    pageState.title = chapterTitle;
    pageState.subject = subjectMatch[1];
    pageState.lastSection = sectionId;
    pageState.lastSectionTitle = sectionTitle;
    pageState.updatedAt = Date.now();
    const checkValues = Object.values(pageState.selfChecks || {});
    learningProgress.recent = {
      href: `${pagePath}${sectionId ? `#${sectionId}` : ""}`,
      page: pagePath,
      title: chapterTitle,
      subject: subjectMatch[1],
      sectionId,
      sectionTitle,
      mastered: checkValues.filter(value => value === "mastered").length,
      review: checkValues.filter(value => value === "review").length,
      totalChecks: pageState.totalChecks || checkValues.length,
      updatedAt: pageState.updatedAt,
    };
    scheduleLearningProgressSave();
  };

  const findSelfCheckSection = () => {
    const directMatch = document.querySelector("#self-check");
    if (directMatch) return directMatch;
    const titleMatch = [...main.querySelectorAll(":scope > section")].find(section =>
      /自我檢測|概念診斷/.test(section.querySelector("h2")?.textContent || "")
    );
    if (titleMatch && !titleMatch.id) titleMatch.id = "self-check";
    return titleMatch || null;
  };

  const selfCheckSection = findSelfCheckSection();

  const enhanceSelfCheck = () => {
    const section = selfCheckSection;
    if (!section || section.querySelector(".self-check-dashboard")) return;
    const detailItems = [...section.querySelectorAll(":scope > details, .section-fold-body > details")].filter(
      item => !item.classList.contains("section-fold")
    );
    const listItems = [
      ...section.querySelectorAll(":scope > ol > li, :scope > ul > li"),
      ...section.querySelectorAll(".section-fold-body > ol > li, .section-fold-body > ul > li"),
    ];
    const items = [...detailItems, ...listItems];
    if (!items.length) return;

    const dashboard = document.createElement("div");
    dashboard.className = "self-check-dashboard";
    const dashboardTitle = document.createElement("strong");
    dashboardTitle.textContent = "本章掌握度";
    const summary = document.createElement("p");
    summary.setAttribute("aria-live", "polite");
    const meter = document.createElement("progress");
    meter.max = items.length;
    meter.setAttribute("aria-label", "已掌握題數");
    dashboard.append(dashboardTitle, summary, meter);
    const heading = section.querySelector("h2");
    const foldBody = section.querySelector(":scope > .section-fold > .section-fold-body");
    if (foldBody) foldBody.prepend(dashboard);
    else heading?.after(dashboard);

    const render = () => {
      pageState.totalChecks = items.length;
      const states = items.map((_, index) => pageState.selfChecks[`check-${index + 1}`] || "unmarked");
      const mastered = states.filter(value => value === "mastered").length;
      const review = states.filter(value => value === "review").length;
      meter.value = mastered;
      summary.textContent = `已掌握 ${mastered}／${items.length} 題 · 待複習 ${review} 題 · 未標記 ${items.length - mastered - review} 題`;
      items.forEach((item, index) => {
        const state = states[index];
        item.dataset.checkState = state;
        item.querySelectorAll("[data-check-result]").forEach(button => {
          button.setAttribute("aria-pressed", String(button.dataset.checkResult === state));
        });
      });
      updateRecent(pageState.lastSection, pageState.lastSectionTitle);
    };

    items.forEach((item, index) => {
      const id = `check-${index + 1}`;
      const controls = document.createElement("div");
      controls.className = "self-check-controls";
      controls.setAttribute("role", "group");
      controls.setAttribute("aria-label", `第 ${index + 1} 題學習狀態`);
      [["mastered", "我會了"], ["review", "待複習"]].forEach(([value, label]) => {
        const button = document.createElement("button");
        button.type = "button";
        button.dataset.checkResult = value;
        button.textContent = label;
        button.addEventListener("click", () => {
          if (pageState.selfChecks[id] === value) delete pageState.selfChecks[id];
          else pageState.selfChecks[id] = value;
          render();
        });
        controls.append(button);
      });
      item.append(controls);
    });
    render();
  };

  const enhanceFigureZoom = () => {
    if (!main.classList.contains("chapter-page")) return;
    if (main.dataset.figureZoom === "off") return;
    // Prefer class over tag: some chapters use <div class="figure">, others <figure class="figure">.
    const figures = [...main.querySelectorAll(".figure")].filter(figure => figure.querySelector("img"));
    if (!figures.length) return;

    const dialog = document.createElement("dialog");
    dialog.className = "figure-lightbox";
    dialog.setAttribute("aria-label", "圖片詳讀");
    dialog.innerHTML = `
      <div class="figure-lightbox__panel">
        <div class="figure-lightbox__toolbar">
          <button type="button" class="figure-lightbox__close" data-lightbox-close aria-label="關閉詳讀">關閉</button>
        </div>
        <img class="figure-lightbox__image" alt="">
        <p class="figure-lightbox__caption" hidden></p>
      </div>
    `;
    document.body.append(dialog);

    const detailImage = dialog.querySelector(".figure-lightbox__image");
    const detailCaption = dialog.querySelector(".figure-lightbox__caption");
    const closeButton = dialog.querySelector("[data-lightbox-close]");
    let lastTrigger = null;

    const closeLightbox = () => {
      if (!dialog.open) return;
      dialog.close();
      lastTrigger?.focus?.();
      lastTrigger = null;
    };

    const openLightbox = (figure, trigger) => {
      const source = figure.querySelector("img");
      if (!source?.src) return;
      lastTrigger = trigger || source;
      detailImage.src = source.currentSrc || source.src;
      detailImage.alt = source.alt || "章節圖片詳讀";
      const caption = figure.querySelector("figcaption, .content-caption")?.textContent?.trim() || "";
      detailCaption.textContent = caption;
      detailCaption.hidden = !caption;
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      closeButton.focus();
    };

    closeButton.addEventListener("click", closeLightbox);
    dialog.addEventListener("click", event => {
      const keepOpen = event.target.closest(".figure-lightbox__image, .figure-lightbox__caption, .figure-lightbox__toolbar, [data-lightbox-close]");
      if (!keepOpen) closeLightbox();
    });
    dialog.addEventListener("cancel", event => {
      event.preventDefault();
      closeLightbox();
    });

    figures.forEach(figure => {
      const image = figure.querySelector("img");
      if (!image || image.dataset.figureZoomReady === "true") return;
      image.dataset.figureZoomReady = "true";
      image.tabIndex = 0;
      image.setAttribute("role", "button");
      image.setAttribute("aria-label", "點擊以詳讀尺寸檢視圖片");
      const activate = event => {
        // Keep modified / non-primary clicks on wrapped links (open in new tab).
        if (event.type === "click" && (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
        openLightbox(figure, image);
      };
      const imageLink = image.closest("a[href]");
      if (imageLink) {
        // Prefer in-page lightbox over navigating to the raw image file.
        imageLink.addEventListener("click", activate);
        imageLink.setAttribute("aria-label", `${image.alt || "章節圖片"}；點擊以詳讀尺寸檢視`);
      } else {
        image.addEventListener("click", activate);
      }
      image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") activate(event);
      });
    });
  };

  const foldOptionalSection = section => {
    if (!section || section.dataset.foldReady === "true") return;
    if (section.querySelector(":scope > details.section-fold")) {
      section.dataset.foldReady = "true";
      return;
    }
    const heading = section.querySelector(":scope > h2, :scope > h3");
    if (!heading) return;

    const details = document.createElement("details");
    details.className = "section-fold";
    const summary = document.createElement("summary");
    summary.className = "section-fold-summary";
    summary.append(heading);

    const body = document.createElement("div");
    body.className = "section-fold-body";
    while (section.firstChild) body.append(section.firstChild);

    details.append(summary, body);
    section.append(details);
    section.dataset.foldReady = "true";
  };

  const collectFoldableSections = () => {
    const sections = new Set();
    main.querySelectorAll(":scope > section#prereq-bridge, :scope > section.prerequisite, :scope > section[id^='prereq']").forEach(section => {
      sections.add(section);
    });
    main.querySelectorAll(":scope > section").forEach(section => {
      const title = section.querySelector(":scope > h2, :scope > h3")?.textContent || "";
      if (/先備知識橋接/.test(title)) sections.add(section);
    });
    if (selfCheckSection) sections.add(selfCheckSection);
    const commonMistakes = document.querySelector("#common-mistakes")
      || [...main.querySelectorAll(":scope > section")].find(section =>
        /初學者常見錯誤|常見錯誤|常見誤解/.test(section.querySelector("h2")?.textContent || "")
      );
    if (commonMistakes) {
      if (!commonMistakes.id) commonMistakes.id = "common-mistakes";
      sections.add(commonMistakes);
    }
    return [...sections];
  };

  const openSectionFoldById = id => {
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    const fold = target.matches("details.section-fold")
      ? target
      : target.querySelector(":scope > details.section-fold");
    if (fold) fold.open = true;
  };

  const openSectionFoldFromHash = () => {
    const raw = location.hash.slice(1);
    if (!raw) return;
    let id = raw;
    try { id = decodeURIComponent(raw); } catch (_) {}
    openSectionFoldById(id);
  };

  const foldOptionalSections = () => {
    collectFoldableSections().forEach(foldOptionalSection);
    openSectionFoldFromHash();
    addEventListener("hashchange", openSectionFoldFromHash);
    document.querySelectorAll('.sidebar a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", () => {
        let id = anchor.hash.slice(1);
        try { id = decodeURIComponent(id); } catch (_) {}
        requestAnimationFrame(() => openSectionFoldById(id));
      });
    });
  };

  const enhanceInlineNotes = () => {
    const notes = [...main.querySelectorAll(".inline-note")];
    if (!notes.length) return;

    let openNote = null;
    const panelFor = note => {
      if (!note) return null;
      if (note._inlineNotePanel) return note._inlineNotePanel;
      const id = note.querySelector(".inline-note__trigger")?.getAttribute("aria-controls");
      return (id && document.getElementById(id)) || note.querySelector(".inline-note__panel");
    };

    const panelHasTeX = panel => /\$|\\\(|\\\[/.test(panel.textContent || "");

    const whenMathJaxReady = callback => {
      const run = () => {
        const api = window.MathJax;
        if (api?.startup?.promise) {
          api.startup.promise.then(callback, () => {});
          return true;
        }
        if (typeof api?.typesetPromise === "function" || typeof api?.typeset === "function") {
          callback();
          return true;
        }
        return false;
      };
      if (run()) return;
      const retry = () => { run(); };
      addEventListener("load", retry, { once: true });
      document.querySelectorAll("script[src*='mathjax' i], script[src*='tex-mml-chtml']").forEach(script => {
        script.addEventListener("load", retry, { once: true });
      });
    };

    const typesetPanel = panel => {
      if (!panel || panel.dataset.mathTypeset || !panelHasTeX(panel)) return;
      if (panel.querySelector("mjx-container, mjx-chtml, .MathJax")) {
        panel.dataset.mathTypeset = "true";
        return;
      }
      const api = window.MathJax;
      if (!api || (typeof api.typesetPromise !== "function" && typeof api.typeset !== "function")) {
        whenMathJaxReady(() => typesetPanel(panel));
        return;
      }

      panel.dataset.mathTypeset = "pending";

      const finish = () => {
        panel.dataset.mathTypeset = "true";
        if (openNote && panelFor(openNote) === panel) positionPanel(openNote);
      };

      const wasOpen = openNote && panelFor(openNote) === panel;
      if (!wasOpen) {
        panel.dataset.mathTypesetHidden = "true";
        panel.hidden = false;
        panel.style.visibility = "hidden";
        panel.style.pointerEvents = "none";
      }

      const after = () => {
        const stillOpen = openNote && panelFor(openNote) === panel;
        if (panel.dataset.mathTypesetHidden === "true" && !stillOpen) {
          panel.hidden = true;
        }
        delete panel.dataset.mathTypesetHidden;
        panel.style.visibility = "";
        panel.style.pointerEvents = "";
        finish();
      };

      if (typeof api.typesetPromise === "function") {
        api.typesetPromise([panel]).then(after).catch(after);
        return;
      }
      if (typeof api.typeset === "function") {
        try { api.typeset([panel]); } catch (_) {}
      }
      after();
    };

    const positionPanel = note => {
      const trigger = note.querySelector(".inline-note__trigger");
      const panel = panelFor(note);
      if (!trigger || !panel || panel.hidden) return;

      const gap = 10;
      const margin = 12;
      const triggerRect = trigger.getBoundingClientRect();
      const panelWidth = Math.min(panel.offsetWidth || 352, window.innerWidth - margin * 2);
      panel.style.width = `${panelWidth}px`;

      let left = triggerRect.left + triggerRect.width / 2 - panelWidth / 2;
      left = Math.max(margin, Math.min(left, window.innerWidth - panelWidth - margin));

      const spaceBelow = window.innerHeight - triggerRect.bottom - margin;
      const spaceAbove = triggerRect.top - margin;
      const panelHeight = panel.offsetHeight || 160;
      const placeBelow = spaceBelow >= Math.min(panelHeight + gap, 120) || spaceBelow >= spaceAbove;
      const top = placeBelow
        ? Math.min(triggerRect.bottom + gap, window.innerHeight - Math.min(panelHeight, window.innerHeight - margin) - margin)
        : Math.max(margin, triggerRect.top - gap - panelHeight);

      panel.dataset.placement = placeBelow ? "below" : "above";
      panel.style.left = `${Math.round(left)}px`;
      panel.style.top = `${Math.round(top)}px`;

      const arrowX = triggerRect.left + triggerRect.width / 2 - left;
      panel.style.setProperty("--inline-note-arrow-x", `${Math.round(Math.max(16, Math.min(arrowX, panelWidth - 16)))}px`);
    };

    const closeNote = note => {
      if (!note) return;
      const trigger = note.querySelector(".inline-note__trigger");
      const panel = panelFor(note);
      if (!trigger || !panel) return;
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (openNote === note) openNote = null;
    };

    const openNotePanel = note => {
      const trigger = note.querySelector(".inline-note__trigger");
      const panel = panelFor(note);
      if (!trigger || !panel) return;
      if (openNote && openNote !== note) closeNote(openNote);
      panel.hidden = false;
      panel.style.visibility = "";
      panel.style.pointerEvents = "";
      delete panel.dataset.mathTypesetHidden;
      trigger.setAttribute("aria-expanded", "true");
      openNote = note;
      positionPanel(note);
      requestAnimationFrame(() => {
        positionPanel(note);
        if (panel.dataset.mathTypeset !== "true" && panel.dataset.mathTypeset !== "pending") typesetPanel(panel);
      });
      panel.querySelector(".inline-note__close")?.focus?.();
    };

    const toggleNote = note => {
      if (openNote === note) {
        closeNote(note);
        note.querySelector(".inline-note__trigger")?.focus?.();
        return;
      }
      openNotePanel(note);
    };

    notes.forEach(note => {
      if (note.dataset.inlineNoteReady === "true") return;
      const trigger = note.querySelector(".inline-note__trigger");
      const panel = note.querySelector(".inline-note__panel");
      if (!trigger || !panel) return;

      if (!panel.id) {
        panel.id = `inline-note-${Math.random().toString(36).slice(2, 9)}`;
      }
      trigger.setAttribute("aria-controls", panel.id);
      trigger.setAttribute("aria-expanded", "false");
      if (!trigger.getAttribute("aria-label")) {
        trigger.setAttribute("aria-label", "顯示補充註解");
      }
      panel.setAttribute("role", "dialog");
      if (!panel.getAttribute("aria-label")) {
        panel.setAttribute("aria-label", "補充說明");
      }
      panel.hidden = true;
      if (note.dataset.displayGroup) {
        panel.dataset.displayGroup = note.dataset.displayGroup;
      }
      if (panel.parentElement !== document.body) {
        document.body.append(panel);
      }
      note._inlineNotePanel = panel;

      let closeBtn = panel.querySelector(".inline-note__close");
      if (!closeBtn) {
        closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "inline-note__close";
        closeBtn.setAttribute("aria-label", "關閉註解");
        closeBtn.textContent = "×";
        panel.prepend(closeBtn);
      }

      trigger.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        toggleNote(note);
      });
      closeBtn.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();
        closeNote(note);
        trigger.focus();
      });
      panel.addEventListener("click", event => event.stopPropagation());

      note.dataset.inlineNoteReady = "true";
    });

    document.addEventListener("click", event => {
      if (!openNote) return;
      if (event.target.closest(".inline-note") || event.target.closest(".inline-note__panel")) return;
      closeNote(openNote);
    });

    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !openNote) return;
      const note = openNote;
      closeNote(note);
      note.querySelector(".inline-note__trigger")?.focus?.();
    });

    const repositionOpen = () => {
      if (openNote) positionPanel(openNote);
    };
    addEventListener("resize", repositionOpen);
    addEventListener("scroll", repositionOpen, { passive: true, capture: true });

    whenMathJaxReady(() => {
      notes.forEach(note => typesetPanel(panelFor(note)));
    });
  };

  const enhanceDeferredMath = () => {
    const whenReady = callback => {
      const run = () => {
        const api = window.MathJax;
        if (api?.startup?.promise) {
          api.startup.promise.then(callback, () => {});
          return true;
        }
        if (typeof api?.typesetPromise === "function") {
          callback();
          return true;
        }
        return false;
      };
      if (run()) return;
      const retry = () => { run(); };
      addEventListener("load", retry, { once: true });
      document.querySelectorAll("script[src*='mathjax' i], script[src*='tex-mml-chtml']").forEach(script => {
        script.addEventListener("load", retry, { once: true });
      });
    };

    const queue = [];
    let busy = false;
    const flush = () => {
      if (busy) return;
      const node = queue.shift();
      if (!node) return;
      const api = window.MathJax;
      if (typeof api?.typesetPromise !== "function") return;
      busy = true;
      const done = () => {
        node.dataset.mathTypeset = "true";
        busy = false;
        flush();
      };
      api.typesetPromise([node]).then(done).catch(done);
    };
    const schedule = node => {
      if (!node || node.dataset.mathTypeset) return;
      if (node.querySelector("mjx-container, mjx-chtml, .MathJax")) {
        node.dataset.mathTypeset = "true";
        return;
      }
      if (!/\$|\\\(|\\\[/.test(node.textContent || "")) {
        node.dataset.mathTypeset = "true";
        return;
      }
      node.dataset.mathTypeset = "pending";
      queue.push(node);
      flush();
    };

    const targets = [
      main.querySelector(".chapter-header"),
      ...main.querySelectorAll(":scope > section"),
    ].filter(Boolean);
    if (!targets.length) targets.push(main);

    whenReady(() => {
      const viewport = innerHeight + 240;
      targets.forEach(node => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom > -40 && rect.top < viewport) schedule(node);
      });
      if (!("IntersectionObserver" in window)) {
        targets.forEach(schedule);
        return;
      }
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          schedule(entry.target);
          observer.unobserve(entry.target);
        });
      }, { rootMargin: "240px 0px", threshold: 0 });
      targets.forEach(node => {
        if (!node.dataset.mathTypeset) observer.observe(node);
      });
    });
  };

  enhanceSelfCheck();
  foldOptionalSections();
  syncDisplayNavigation();
  enhanceFigureZoom();
  enhanceInlineNotes();
  enhanceDeferredMath();
  refreshIcons();

  let activeTocLink = null;
  const chapterSections = [...main.querySelectorAll(":scope > section[id]")];
  if (chapterTitle) updateRecent(pageState.lastSection, pageState.lastSectionTitle);
  if ("IntersectionObserver" in window && chapterSections.length) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const section = entry.target;
        const next = tocLinkById.get(section.id);
        if (next && next !== activeTocLink) {
          activeTocLink?.classList.remove("active");
          next.classList.add("active");
          activeTocLink = next;
        }
        setFocusCurrent(section);
        if (chapterTitle) {
          const title = section.querySelector("h2")?.textContent?.trim() || "";
          if (pageState.lastSection !== section.id) updateRecent(section.id, title);
        }
      }
    }, { rootMargin: "-18% 0px -65%", threshold: 0 });
    chapterSections.forEach(section => observer.observe(section));
  }
})();
