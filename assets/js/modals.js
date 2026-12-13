/* Shared Consultation & Document Checklist Modals Across All Pages */
let cachedServices = [];

function injectSharedModals() {
    const modalHost = document.getElementById('shared-modals');
    if (!modalHost) return;

    modalHost.innerHTML = `
        <!-- Quick Consultation Modal -->
        <div id="leadModal" class="fixed inset-0 bg-slate-950/75 backdrop-blur-sm hidden items-center justify-center p-4 z-50">
            <div class="bg-white rounded-3xl max-w-md w-full p-5 shadow-2xl border border-slate-100 relative max-h-[95vh] overflow-y-auto custom-scrollbar">
                <button onclick="closeModal('leadModal')" class="absolute right-4 top-4 text-slate-400 hover:text-slate-600 w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center transition">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <div class="flex items-center gap-3 mb-4">
                    <div class="w-10 h-10 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center text-lg font-bold">
                        <i class="fa-solid fa-headset"></i>
                    </div>
                    <div>
                        <h2 id="leadModalTitle" class="text-base font-bold text-slate-900">Book Free 10-Min Consultation</h2>
                        <p class="text-xs text-slate-500">Get exact checklist & quotes directly on WhatsApp</p>
                    </div>
                </div>

                <form id="leadForm" onsubmit="submitSharedLead(event)" class="space-y-3 text-xs sm:text-sm">
                    <div>
                        <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">Full Name *</label>
                        <input type="text" id="leadName" placeholder="e.g. Rahul Patel" required class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-600 outline-none">
                    </div>

                    <div>
                        <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">Mobile / WhatsApp Number *</label>
                        <input type="tel" id="leadPhone" pattern="[0-9]{10}" placeholder="10-digit mobile number" required class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-600 outline-none">
                    </div>

                    <div>
                        <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">Service / Requirement *</label>
                        <input type="text" id="leadServiceInput" placeholder="e.g. Home Loan, Health Insurance, SIP, GST, PAN..." required class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-600 outline-none font-medium">
                    </div>

                    <div>
                        <label class="block text-[11px] font-semibold text-slate-600 uppercase mb-1">City / Remarks (Optional)</label>
                        <input type="text" id="leadNotes" placeholder="e.g. Zundal / Chandkheda / Amount or specific query..." class="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-600 outline-none">
                    </div>

                    <button type="submit" class="w-full mt-2 bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold shadow-md transition flex items-center justify-center gap-2">
                        <i class="fa-brands fa-whatsapp text-base"></i> Continue on WhatsApp
                    </button>
                </form>
            </div>
        </div>

        <!-- Document Checklist Modal -->
        <div id="checklistModal" class="fixed inset-0 bg-slate-950/75 backdrop-blur-sm hidden items-center justify-center p-3 sm:p-4 z-50">
            <div class="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-slate-100 overflow-hidden relative max-h-[90vh] flex flex-col">
                <div class="bg-gradient-to-r from-brand-950 to-indigo-900 text-white p-4 sm:p-5 flex items-center justify-between gap-3">
                    <div>
                        <span class="text-[10px] uppercase tracking-wider font-bold text-indigo-300 block">Transparent Pre-Submission Guide</span>
                        <h2 id="checklistModalHeading" class="text-base sm:text-lg font-extrabold">Required Document Checklists</h2>
                    </div>
                    <button onclick="closeModal('checklistModal')" class="text-slate-300 hover:text-white bg-white/10 w-8 h-8 rounded-full flex items-center justify-center transition">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>

                <div class="p-3.5 sm:p-4 bg-slate-50 border-b border-slate-200">
                    <div class="relative">
                        <i class="fa-solid fa-magnifying-glass absolute left-3 top-2.5 text-slate-400 text-xs"></i>
                        <input type="text" id="modalSearchInput" onkeyup="filterChecklistModal()" placeholder="Search service (e.g. Home Loan, Health Insurance, UGVCL, PAN, Passport)..." class="w-full pl-8 pr-3 py-2 text-xs bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-brand-600 outline-none">
                    </div>
                </div>

                <div id="checklistModalBody" class="p-4 sm:p-5 overflow-y-auto custom-scrollbar space-y-3 flex-1"></div>
            </div>
        </div>
    `;
}

function openLeadModal(prefillService = '', title = 'Book Free 10-Min Consultation') {
    const modal = document.getElementById('leadModal');
    if (!modal) return;
    document.getElementById('leadModalTitle').innerText = title;
    if (prefillService) document.getElementById('leadServiceInput').value = prefillService;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

function submitSharedLead(e) {
    e.preventDefault();
    const name = document.getElementById('leadName').value.trim();
    const phone = document.getElementById('leadPhone').value.trim();
    const service = document.getElementById('leadServiceInput').value.trim();
    const notes = document.getElementById('leadNotes').value.trim();

    const msg =
        `*Consultation Request — PD Digital Services*\n` +
        `*Name:* ${name}\n` +
        `*Mobile:* ${phone}\n` +
        `*Service:* ${service}` +
        (notes ? `\n*Details:* ${notes}` : '');

    document.getElementById('leadForm').reset();
    closeModal('leadModal');
    window.open(getWhatsAppUrl(msg), '_blank');
}

async function openChecklistDirectory(keyword = '', heading = 'Required Document Checklists') {
    const modal = document.getElementById('checklistModal');
    if (!modal) return;
    document.getElementById('checklistModalHeading').innerText = heading;
    document.getElementById('modalSearchInput').value = keyword;
    modal.classList.remove('hidden');
    modal.classList.add('flex');

    if (!cachedServices.length) {
        try {
            const res = await fetch(SITE_CONFIG.dataUrl);
            if (res.ok) {
                const raw = await res.json();
                cachedServices = Array.isArray(raw) ? raw : (raw.data || []);
            }
        } catch (err) {
            console.warn('Checklist JSON fallback active:', err);
        }
    }
    filterChecklistModal();
}

function filterChecklistModal() {
    const q = (document.getElementById('modalSearchInput')?.value || '').toLowerCase().trim();
    const body = document.getElementById('checklistModalBody');
    if (!body) return;

    const matches = cachedServices.filter(s =>
        !q ||
        (s.service_name || '').toLowerCase().includes(q) ||
        (s.documents_required || '').toLowerCase().includes(q) ||
        (s.category || '').toLowerCase().includes(q)
    );

    if (!matches.length) {
        body.innerHTML = `
            <div class="text-center py-8 space-y-3">
                <p class="text-xs text-slate-600">Message our desk on WhatsApp for the exact document checklist for <strong>${q || 'your requirement'}</strong>.</p>
                <a href="${getWhatsAppUrl('Hi PD Digital Services, please share the document checklist for: ' + (q || 'my service'))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold">
                    <i class="fa-brands fa-whatsapp"></i> Get Checklist on WhatsApp
                </a>
            </div>
        `;
        return;
    }

    body.innerHTML = matches.map(s => `
        <div class="bg-slate-50 border border-slate-200 rounded-2xl p-4">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <span class="text-[10px] font-bold uppercase tracking-wider text-brand-700 bg-brand-50 px-2.5 py-0.5 rounded-full">${s.category || 'Service'}</span>
                ${s.processing_time ? `<span class="text-[11px] text-slate-500"><i class="fa-regular fa-clock mr-1"></i>${s.processing_time}</span>` : ''}
            </div>
            <h3 class="font-bold text-sm text-slate-900 mb-2">${s.service_name}</h3>
            <div class="bg-white border border-slate-200/80 rounded-xl p-3 text-xs text-slate-600 whitespace-pre-line leading-relaxed mb-3">
                <strong class="text-slate-800 block text-[11px] uppercase tracking-wider mb-1">Documents Required:</strong>
                ${s.documents_required || 'Standard KYC documents required.'}
            </div>
            <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-emerald-700">${s.fee_info || 'Transparent Desk Fee'}</span>
                <a href="${getWhatsAppUrl('Hi PD Digital Services, I want to apply for: ' + (s.service_name || ''))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
                    <i class="fa-brands fa-whatsapp"></i> Start on WhatsApp
                </a>
            </div>
        </div>
    `).join('');
}
