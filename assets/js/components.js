/* Shared Header, Mobile Drawer, Footer, and WhatsApp Helper */
function getWhatsAppUrl(message) {
    return `https://wa.me/${SITE_CONFIG.phonePrimary}?text=${encodeURIComponent(message)}`;
}

function toggleMobileMenu(forceState) {
    const panel = document.getElementById('mobileMenuPanel');
    const icon = document.getElementById('mobileMenuIcon');
    const btn = document.getElementById('mobileMenuBtn');
    if (!panel) return;

    const shouldOpen = typeof forceState === 'boolean'
        ? forceState
        : panel.classList.contains('hidden');

    panel.classList.toggle('hidden', !shouldOpen);
    if (icon) icon.className = shouldOpen ? 'fa-solid fa-xmark text-sm' : 'fa-solid fa-bars text-sm';
    if (btn) btn.setAttribute('aria-expanded', String(shouldOpen));
}

function renderSharedHeader(activePage = 'index.html') {
    const headerHost = document.getElementById('site-header');
    if (!headerHost) return;
    // Allows the dark strip to scroll away while keeping the white menu bar frozen at the top
    headerHost.className = "contents";

    const desktopLinks = SITE_CONFIG.navLinks.map(link => {
        const isActive = link.href === activePage;
        return `<a href="${link.href}" class="${isActive ? 'text-brand-600 font-extrabold border-b-2 border-brand-600 pb-0.5' : 'hover:text-brand-600'} transition whitespace-nowrap">${link.label}</a>`;
    }).join('');

    const mobileLinks = SITE_CONFIG.navLinks.map(link => {
        const isActive = link.href === activePage;
        return `
            <a href="${link.href}" class="px-3 py-2.5 rounded-xl ${isActive ? 'bg-brand-50 text-brand-700 border border-brand-200' : 'bg-slate-50 hover:bg-brand-50 hover:text-brand-700'} flex items-center gap-2 transition">
                <i class="${link.icon} text-brand-600 w-3.5"></i>
                <span>${link.label}</span>
            </a>
        `;
    }).join('');

    headerHost.innerHTML = `
        <!-- Top Credibility Bar -->
        <div class="bg-slate-950 text-slate-300 text-[11px] py-1.5 px-4 border-b border-white/10">
            <div class="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
                <div class="flex items-center gap-2.5">
                    <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1.5 animate-pulse"></span>
                        Open Today
                    </span>
                    <span class="text-slate-300 hidden md:inline">
                        ${SITE_CONFIG.addressShort} • ${SITE_CONFIG.hours}
                    </span>
                </div>

                <div class="flex items-center gap-4">
                    <a href="${SITE_CONFIG.mapsUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold transition">
                        <i class="fa-solid fa-star text-[10px]"></i>
                        <span>${SITE_CONFIG.googleRating}</span>
                    </a>
                    <a href="tel:+${SITE_CONFIG.phonePrimary}" class="hover:text-white transition flex items-center gap-1 font-medium">
                        <i class="fa-solid fa-phone text-indigo-400"></i>
                        ${SITE_CONFIG.phoneDisplayPrimary}
                    </a>
                </div>
            </div>
        </div>

        <!-- Sticky Responsive Navigation -->
        <header class="bg-white/95 border-b border-slate-200/80 sticky top-0 z-40 backdrop-blur-md">
            <div class="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
                <a href="index.html" class="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink">
                    <img src="images/Logo_1.webp" alt="${SITE_CONFIG.brandName} Logo" class="h-9 sm:h-11 w-auto object-contain shrink-0">
                    <div class="min-w-0">
                        <span class="text-sm sm:text-base font-extrabold text-slate-900 leading-none tracking-tight block truncate">
                            ${SITE_CONFIG.brandName}
                        </span>
                        <span class="text-[10px] font-medium text-slate-500 block mt-0.5 truncate">
                            ${SITE_CONFIG.tagline}
                        </span>
                    </div>
                </a>

                <nav class="hidden md:flex items-center gap-4 lg:gap-6 text-xs font-semibold text-slate-600 shrink-0">
                    ${desktopLinks}
                </nav>

                <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <a href="${getWhatsAppUrl('Hi PD Digital Services, I would like assistance with a service.')}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 shadow-sm transition">
                        <i class="fa-brands fa-whatsapp text-sm"></i>
                        <span class="hidden sm:inline">WhatsApp</span>
                    </a>

                    <button type="button" id="mobileMenuBtn" onclick="toggleMobileMenu()" aria-label="Open menu" aria-expanded="false" class="md:hidden inline-flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition">
                        <i id="mobileMenuIcon" class="fa-solid fa-bars text-sm"></i>
                        <span>Menu</span>
                    </button>
                </div>
            </div>

            <div id="mobileMenuPanel" class="hidden md:hidden bg-white border-t border-slate-200/80 px-4 py-3 shadow-xl">
                <nav class="grid grid-cols-2 gap-2 text-xs font-semibold text-slate-700">
                    ${mobileLinks}
                </nav>
            </div>
        </header>
    `;
}

function renderSharedFooter() {
    const footerHost = document.getElementById('site-footer');
    if (!footerHost) return;

    footerHost.innerHTML = `
        <footer class="bg-slate-900 text-slate-400 text-xs pt-9 pb-7 border-t border-slate-800 mt-auto">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 md:grid-cols-3 gap-7 pb-7 border-b border-slate-800">
                    <div class="space-y-2">
                        <span class="text-white font-extrabold text-sm block">${SITE_CONFIG.brandName}</span>
                        <p class="leading-relaxed">
                            Independent financial advisory, insurance POSP, mutual fund distribution, and citizen documentation desk serving Ahmedabad and Gandhinagar.
                        </p>
                        <div class="pt-1 space-y-1 text-[11px] text-slate-300">
                            <p><strong class="text-white">Proprietor:</strong> ${SITE_CONFIG.proprietor}</p>
                            <p><strong class="text-white">Registrations:</strong> AMFI-Registered Mutual Fund Distributor (${SITE_CONFIG.arn}) • Certified Insurance POSP & Loan Facilitator • CSC Desk</p>
                        </div>
                    </div>

                    <div class="space-y-2">
                        <h4 class="text-white font-bold text-sm">Office Address & Hours</h4>
                        <p class="leading-relaxed text-slate-300">${SITE_CONFIG.addressFull}</p>
                        <p class="text-[11px] text-slate-300"><strong class="text-white">Hours:</strong> ${SITE_CONFIG.hours}</p>
                        <a href="${SITE_CONFIG.mapsUrl}" target="_blank" rel="noopener noreferrer" class="text-indigo-400 hover:text-indigo-300 inline-flex items-center gap-1.5 font-semibold pt-0.5">
                            <i class="fa-solid fa-location-arrow text-[10px]"></i> Open in Google Maps
                        </a>
                    </div>

                    <div class="space-y-2">
                        <h4 class="text-white font-bold text-sm">Direct Desk Contact</h4>
                        <div class="space-y-1">
                            <p><a href="tel:+${SITE_CONFIG.phonePrimary}" class="text-indigo-400 hover:underline font-semibold">${SITE_CONFIG.phoneDisplayPrimary}</a> <span class="text-slate-500">(Primary / WhatsApp)</span></p>
                            <p><a href="tel:+919601333379" class="text-indigo-400 hover:underline font-semibold">${SITE_CONFIG.phoneDisplaySecondary}</a> <span class="text-slate-500">(Office Desk)</span></p>
                        </div>
                        <div class="flex flex-wrap gap-2 pt-2">
                            <a href="${getWhatsAppUrl('Hi PD Digital Services, I would like to connect with your desk.')}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950 text-emerald-300 border border-emerald-800/70 hover:bg-emerald-800 hover:text-white transition font-semibold">
                                <i class="fa-brands fa-whatsapp"></i> WhatsApp Desk
                            </a>
                            <button type="button" onclick="openChecklistDirectory()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700 hover:bg-brand-600 hover:text-white transition font-semibold">
                                <i class="fa-solid fa-list-check"></i> Document Checklists
                            </button>
                        </div>
                    </div>
                </div>

                <div class="pt-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-[11px] text-slate-500">
                    <p class="max-w-4xl leading-relaxed">
                        <strong class="text-slate-400">Disclaimer:</strong> Mutual Fund investments are subject to market risks, read all scheme-related documents carefully. Insurance is a subject matter of solicitation. Loan approvals and interest rates are subject to respective bank and NBFC underwriting norms.
                    </p>
                    <p class="shrink-0">&copy; 2026 ${SITE_CONFIG.brandName}.</p>
                </div>
            </div>
        </footer>
    `;
}
