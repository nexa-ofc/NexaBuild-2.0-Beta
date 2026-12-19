/* NexaBuild · icons.js — perpustakaan ikon SVG line-art (24x24, garis 2, ujung bulat).
   Satu ikon per fungsi. Emoji hanya dipakai bila sebuah ikon tidak tersedia. */
(function () {
  var P = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5.5h4v5.5"/>',
    build: '<path d="m14.5 6.5 3 3"/><path d="M4 20l8.2-8.2"/><path d="m11 5.5 3.2-2.7 6 6-2.7 3.2-2.3-.8-6.4-6.4z"/>',
    history: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    menu: '<path d="M4 7h16"/><path d="M4 12h10"/><path d="M4 17h16"/>',
    close: '<path d="M6 6l12 12"/><path d="M18 6 6 18"/>',
    cube: '<path d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"/><path d="m4 7.4 8 4.6 8-4.6"/><path d="M12 12v9.2"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m10.8 12.2 9.2-9.2"/><path d="m17 6 3 3"/><path d="m14.5 8.5 2.5 2.5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18"/><path d="M10.6 5.1A9.7 9.7 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.7C3.9 8.5 2 12 2 12s3.6 7 10 7a9.8 9.8 0 0 0 4.2-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    folder: '<path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h4.2l2 2.5h8.8A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>',
    zip: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M10 7h1.5M10 10h1.5M10 13h1.5"/><rect x="9.5" y="15" width="3" height="3.5" rx=".8"/>',
    link: '<path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3A4.5 4.5 0 0 0 13 4.6l-1 1"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3A4.5 4.5 0 0 0 11 19.4l1-1"/>',
    upload: '<path d="M12 16V4"/><path d="m7 9 5-5 5 5"/><path d="M4 16v3.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
    download: '<path d="M12 4v12"/><path d="m7 11 5 5 5-5"/><path d="M4 16v3.5A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5V16"/>',
    wand: '<path d="m4 20 11-11"/><path d="m14 7 3 3"/><path d="M18.5 3v3M20 4.5h-3M6 3.5v2M7 4.5H5M20 14v2.5M21.2 15.2h-2.4"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.200-.3-.3-.5-.7-.5-1.100 0-.9.8-1.700 1.700-1.700H16.500A4.500 4.500 0 0 0 21 11 8 8 0 0 0 12 3z"/><circle cx="7.500" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>',
    type: '<path d="M5 7V5h14v2"/><path d="M12 5v14"/><path d="M9 19h6"/>',
    corner: '<path d="M4 20V11a7 7 0 0 1 7-7h9"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    grid: '<rect x="3.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="3.500" width="7" height="7" rx="1.500"/><rect x="3.500" y="13.500" width="7" height="7" rx="1.500"/><rect x="13.500" y="13.500" width="7" height="7" rx="1.500"/>',
    zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    play: '<path d="M7 4.500v15l12-7.500z"/>',
    stop: '<rect x="5.500" y="5.500" width="13" height="13" rx="2"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.500-3.500L4 9"/><path d="M4 4v5h5"/><path d="M4 13a8 8 0 0 0 14.500 3.500L20 15"/><path d="M20 20v-5h-5"/>',
    redo: '<path d="M20 5v5h-5"/><path d="M20 10a8 8 0 1 0 1.200 5.200"/>',
    check: '<path d="m4.500 12.500 5 5 10-11"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    alert: '<path d="M10.300 3.900 1.800 18a2 2 0 0 0 1.700 3h17a2 2 0 0 0 1.700-3L13.700 3.900a2 2 0 0 0-3.400 0z"/><path d="M12 9v4M12 17h.010"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.010"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4.500A1.500 1.500 0 0 1 3 13.500v-9A1.500 1.500 0 0 1 4.500 3h9A1.500 1.500 0 0 1 15 4.500V5"/>',
    trash: '<path d="M4 7h16"/><path d="M9 7V4.500A1.500 1.500 0 0 1 10.500 3h3A1.500 1.500 0 0 1 15 4.500V7"/><path d="M6 7l1 12.500A1.500 1.500 0 0 0 8.500 21h7a1.500 1.500 0 0 0 1.500-1.500L18 7"/><path d="M10 11v6M14 11v6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.500-3.500"/>',
    camera: '<path d="M4 8.500A1.500 1.500 0 0 1 5.500 7h2L9 5h6l1.500 2h2A1.500 1.500 0 0 1 20 8.500v9a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 17.500z"/><circle cx="12" cy="13" r="3.500"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0"/><path d="M12 17.500V21M9 21h6"/>',
    bluetooth: '<path d="m7 7 10 10-5 4.500V2.500L17 7 7 17"/>',
    pin: '<path d="M12 21s-7-6.200-7-11.500a7 7 0 0 1 14 0C19 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15z"/><path d="M10 21h4"/>',
    wifi: '<path d="M2.500 9a14 14 0 0 1 19 0"/><path d="M5.500 12.500a9.500 9.500 0 0 1 13 0"/><path d="M8.800 16a5 5 0 0 1 6.400 0"/><path d="M12 19.500h.010"/>',
    database: '<ellipse cx="12" cy="5.500" rx="8" ry="2.800"/><path d="M4 5.500v13c0 1.500 3.600 2.800 8 2.800s8-1.300 8-2.800v-13"/><path d="M4 12c0 1.500 3.600 2.800 8 2.800s8-1.300 8-2.800"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2.500"/><circle cx="9" cy="10" r="1.800"/><path d="m4 18 5-5 4 4 3-3 4 4"/>',
    users: '<circle cx="9" cy="8" r="3.500"/><path d="M2.500 20a6.500 6.500 0 0 1 13 0"/><path d="M16 4.800a3.500 3.500 0 0 1 0 6.400"/><path d="M18 14.500a6.500 6.500 0 0 1 3.500 5.500"/>',
    calendar: '<rect x="3.500" y="5" width="17" height="15.500" rx="2.500"/><path d="M3.500 10h17M8 3v4M16 3v4"/>',
    phone: '<path d="M5 3.500h3.500l1.800 4.500-2.300 1.500a11 11 0 0 0 5.500 5.500l1.500-2.300 4.500 1.800V18a2.500 2.500 0 0 1-2.500 2.500A15.500 15.500 0 0 1 3 6a2.500 2.500 0 0 1 2-2.500z"/>',
    vibrate: '<rect x="8" y="3" width="8" height="18" rx="2"/><path d="M3.500 8v8M20.500 8v8M1 10.500v3M23 10.500v3"/>',
    radar: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="M12 12 18.500 5.500"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300l1.800 1.800M16.900 16.900l1.800 1.800M5.300 18.700l1.800-1.800M16.900 7.100l1.800-1.800"/>',
    moon: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z"/>',
    shield: '<path d="M12 3 4.500 6v6c0 4.500 3.200 7.800 7.500 9 4.300-1.200 7.500-4.500 7.500-9V6z"/><path d="m9 12 2.200 2.200L15.500 10"/>',
    gauge: '<path d="M4.500 17A8.500 8.500 0 1 1 19.500 17"/><path d="m12 13 4-4"/><circle cx="12" cy="13" r="1.200"/>',
    tag: '<path d="M3 12.500V4.500A1.500 1.500 0 0 1 4.500 3h8l8.500 8.500a1.500 1.500 0 0 1 0 2.100l-7.400 7.400a1.500 1.500 0 0 1-2.100 0z"/><circle cx="8" cy="8" r="1.500"/>',
    package: '<path d="m12 2.500 8.500 4.500v10L12 21.500 3.500 17V7z"/><path d="m3.500 7 8.500 4.500L20.500 7M12 11.500v10"/>',
    terminal: '<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="m7 9.500 3 2.500-3 2.500M12.500 15H17"/>',
    code: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.500 5l-3 14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    cart: '<circle cx="9" cy="20" r="1.500"/><circle cx="18" cy="20" r="1.500"/><path d="M2.500 3.500h3l2.600 11.500h10.400L21 7H6.200"/>',
    book: '<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 23H20v-5"/>',
    gamepad: '<rect x="2.500" y="7" width="19" height="11" rx="5"/><path d="M7.500 10.500v4M5.500 12.500h4M15.500 11.500h.010M18 13.500h.010"/>',
    video: '<rect x="2.500" y="6" width="13" height="12" rx="2.500"/><path d="m15.500 10.500 6-3v9l-6-3"/>',
    map: '<path d="m3 6.500 6-2.500 6 2.500 6-2.500v13.500l-6 2.500-6-2.500-6 2.500z"/><path d="M9 4v13.500M15 6.500V20"/>',
    chat: '<path d="M4 5.500A1.500 1.500 0 0 1 5.500 4h13A1.500 1.500 0 0 1 20 5.500v9a1.500 1.500 0 0 1-1.500 1.500H10l-4.500 4V16h0A1.500 1.500 0 0 1 4 14.500z"/><path d="M8 9h8M8 12h5"/>',
    scan: '<path d="M4 8V5.500A1.500 1.500 0 0 1 5.500 4H8M16 4h2.500A1.500 1.500 0 0 1 20 5.500V8M20 16v2.500a1.500 1.500 0 0 1-1.500 1.500H16M8 20H5.500A1.500 1.500 0 0 1 4 18.500V16"/><path d="M4 12h16"/>',
    device: '<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M11 18.500h2"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    share: '<circle cx="6" cy="12" r="2.500"/><circle cx="18" cy="6" r="2.500"/><circle cx="18" cy="18" r="2.500"/><path d="m8.200 10.800 7.600-3.600M8.200 13.200l7.600 3.600"/>',
    external: '<path d="M14 4h6v6"/><path d="m20 4-9 9"/><path d="M18 14v4.500a1.500 1.500 0 0 1-1.500 1.500h-11A1.500 1.500 0 0 1 4 18.500v-11A1.500 1.500 0 0 1 5.500 6H10"/>',
    chevdown: '<path d="m6 9 6 6 6-6"/>',
    chevup: '<path d="m6 15 6-6 6 6"/>',
    chevright: '<path d="m9 6 6 6-6 6"/>',
    chevleft: '<path d="m15 6-6 6 6 6"/>',
    arrowup: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    arrowdown: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    filter: '<path d="M3 5h18l-7 8.500V20l-4-2v-4.500z"/>',
    star: '<path d="m12 3 2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100L3.200 9.500l6.100-.9z"/>',
    heart: '<path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z"/>',
    flame: '<path d="M12 21a6.500 6.500 0 0 0 6.500-6.500c0-3.500-2.500-5-3.500-8-1.500 1-2.500 2.500-2.500 4.500-1.500-.5-2.500-2-2.500-4C7.500 9 5.500 11 5.500 14.500A6.500 6.500 0 0 0 12 21z"/>',
    trophy: '<path d="M8 4h8v6a4 4 0 0 1-8 0z"/><path d="M8 6H4.500v1.500A3.500 3.500 0 0 0 8 11M16 6h3.500v1.500A3.500 3.500 0 0 1 16 11M12 14v4M8.500 21h7M10 18h4"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2V16h5v-.1c0-.8.4-1.500 1-2A6 6 0 0 0 12 3z"/>',
    rocket: '<path d="M5 15c-1.500 1.200-2 4-2 4s2.800-.5 4-2"/><path d="M14 4c3-1 6-1 6-1s0 3-1 6c-1.500 3.500-4.500 6-8 7l-3-3c1-3.500 3.500-6.500 7-7z"/><circle cx="15" cy="9" r="1.500"/><path d="m9 15-3-.5L4.500 12l3.500-1M12 18l.5 3 2.500 1.500 1-3.500"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    calc: '<rect x="5" y="3" width="14" height="18" rx="2.500"/><path d="M8.500 7.500h7M9 12h.010M12 12h.010M15 12h.010M9 16h.010M12 16h.010M15 16h.010"/>',
    check2: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="m8.500 12 2.500 2.500 4.500-5"/>',
    note: '<path d="M5 3h10l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 11h8M8 15h5"/>',
    timer: '<circle cx="12" cy="13.500" r="7.500"/><path d="M12 9.500v4l2.500 1.500M9.500 3h5"/>',
    counter: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    lock: '<rect x="4.500" y="10.500" width="15" height="10" rx="2.500"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.7.400-1 1-1 1.700M12 17h.010"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    briefcase: '<rect x="3" y="7.500" width="18" height="12.500" rx="2.500"/><path d="M9 7.500V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500v2M3 13h18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="m3.500 7 8.500 6 8.500-6"/>',
    party: '<path d="m4 20 3-9 6 6z"/><path d="M13 5.500l.5 2M17 8l-1.500 1.500M18.500 13l-2-.5M10 3.500v2"/>',
    eyedrop: '<path d="m4 20 1-4 9-9 3 3-9 9z"/><path d="m13.500 5.500 2-2a2 2 0 0 1 3 0l1 1a2 2 0 0 1 0 3l-2 2"/>',
    ruler: '<path d="m3.500 17 13.500-13.500 3.500 3.500L7 20.500z"/><path d="m7.500 13 2 2M10.500 10l1.500 1.500M13.500 7l2 2"/>',
    shadow: '<rect x="4" y="4" width="12" height="12" rx="2.500"/><path d="M19 8v10.500a1.500 1.500 0 0 1-1.500 1.500H8"/>',
    motion: '<path d="M4 12h5M4 7h8M4 17h8"/><path d="m15 8 5 4-5 4z"/>',
    width: '<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/>',
    texture: '<path d="M4 4h16v16H4z"/><path d="M4 9.500h16M4 14.500h16M9.500 4v16M14.500 4v16"/>',
    widget: '<rect x="3.500" y="3.500" width="8" height="8" rx="2"/><rect x="12.500" y="3.500" width="8" height="5" rx="2"/><rect x="3.500" y="12.500" width="8" height="5" rx="2"/><rect x="12.500" y="10.500" width="8" height="10" rx="2"/>',
    save: '<path d="M5 3h11l4 4v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M8 3v5h7V3M8 21v-7h8v7"/>',
    reset: '<path d="M4 4v6h6"/><path d="M5.200 15a8 8 0 1 0 1.200-6.800L4 10"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2.500"/><path d="M8 4v16M16 4v16M3 9h5M3 15h5M16 9h5M16 15h5"/>',
    wrench: '<path d="M14.500 6.500a4 4 0 0 0 5 5l-9.500 9.500a2.100 2.100 0 0 1-3-3z"/><path d="m14.500 6.500-1-3 3.500 1 1 3.500"/>',
    pen: '<path d="M4 20h4L19 9a2.800 2.800 0 0 0-4-4L4 16z"/><path d="m13.500 6.500 4 4"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>'
  };
  /* tulis ulang "x.500" -> "x.5" tidak perlu; angka valid apa adanya */
  var A = { layers2: 'layers', run: 'refresh', cam: 'camera', hist: 'history', ext: 'external', wifi2: 'wifi', gauge2: 'gauge', sparkle: 'wand', clock: 'history', settings: 'sliders', dl: 'download', up: 'upload', sq: 'stop', web: 'globe', lockk: 'lock', phone2: 'phone' };
  function ico(name, cls) {
    var n = P[name] ? name : (A[name] || '');
    var body = P[n];
    if (!body) return '<span class="ic ic-miss" aria-hidden="true">' + (name ? String(name).charAt(0).toUpperCase() : '?') + '</span>';
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  function hydrate(root) {
    (root || document).querySelectorAll('i.ico[data-ico]').forEach(function (e) {
      var t = document.createElement('template'); t.innerHTML = ico(e.getAttribute('data-ico'), e.getAttribute('data-c') || '');
      if (t.content.firstChild) e.replaceWith(t.content.firstChild);
    });
  }
  window.nxHydrate = hydrate;
  window.NX_ICONS = P;
  window.ico = ico;
  window.ic = function (n) { return ico(n); };   /* kompatibel dengan kode lama */
  window.NX_ICON_NAMES = Object.keys(P);
  hydrate();
})();
