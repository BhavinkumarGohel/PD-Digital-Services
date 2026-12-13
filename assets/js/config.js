/* Master Configuration — Edit numbers, ARN, reviews, or links once here */
const SITE_CONFIG = {
    brandName: "PD Digital Services",
    tagline: "Loans • Insurance • Wealth • Tax • Citizen Desk",
    proprietor: "Bhavinkumar Gohel",
    arn: "ARN - 326820",
    phonePrimary: "919601333379",
    phoneDisplayPrimary: "+91 97120 87970",
    phoneDisplaySecondary: "+91 96013 33379",
    addressShort: "Maitri Lake View, E 27, Zundal, Gandhinagar 382421",
    addressFull: "Maitri Lake View, E 27, Zundal Gam, Gandhinagar, Gujarat 382421",
    hours: "Mon–Sat: 9:00 AM – 8:00 PM | Sun: 9:00 AM – 2:00 PM",
    mapsUrl: "https://maps.app.goo.gl/8VMbxQmiiqqbtSxC6",
    googleRating: "5.0 ★ (44 Google Reviews)",
    dataUrl: "data/services.json",

    navLinks: [
        { label: "Home", href: "index.html", icon: "fa-solid fa-house" },
        { label: "Loans", href: "loan.html", icon: "fa-solid fa-hand-holding-dollar" },
        { label: "Insurance", href: "insurance.html", icon: "fa-solid fa-shield-heart" },
        { label: "Wealth", href: "wealth.html", icon: "fa-solid fa-chart-line" },
        { label: "GST & Tax", href: "gst-tax.html", icon: "fa-solid fa-calculator" },
        { label: "Citizen Desk", href: "citizen-desk.html", icon: "fa-solid fa-id-card" }
    ],

    milestones: [
        { number: "450+", label: "Applications & Client Accounts", color: "text-brand-700" },
        { number: "₹1.90 Cr+", label: "Loans Disbursed", color: "text-emerald-600" },
        { number: "55+", label: "Policies & Families Protected", color: "text-brand-700" },
        { number: "15+", label: "Partner Banks & NBFCs", color: "text-amber-600" }
    ],

    googleReviews: [
        {
            reviewer: "Home & Business Loan Client",
            serviceTag: "Loans & Credit",
            text: "Bhavinbhai compared multiple bank offers clearly and handled all loan documentation smoothly. Very transparent process from application to disbursement."
        },
        {
            reviewer: "Insurance & SIP Investor",
            serviceTag: "Insurance & Wealth",
            text: "Explained health insurance coverage and mutual fund SIP options in simple terms without any pressure. Reliable local advisor in Zundal."
        },
        {
            reviewer: "New Home Buyer, Gandhinagar-Ahmedabad",
            serviceTag: "Property & Electricity Transfer",
            text: "Got our Torrent/UGVCL electricity name change and property tax transfer completed hassle-free with an exact document checklist beforehand."
        },
        {
            reviewer: "Passport & PAN Applicant",
            serviceTag: "Citizen Documentation",
            text: "Fast turnaround and regular WhatsApp updates for our family passport renewal and PAN card work. Saved us multiple trips."
        }
    ]
};
