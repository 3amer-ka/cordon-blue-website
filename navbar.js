/**
 * Cordon Blue Global Services - Navigation Components
 * Modern Web Components with semantic HTML and accessibility
 */

class MainHeader extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
        this.addEventListeners();
    }

    /** Get navigation links with active state detection */
    getNavLinks() {
        const currentPath = window.location.pathname;
        const isActive = (filename) =>
            (currentPath === '/' || currentPath.endsWith('index.html')) && filename === 'index.html' ||
            currentPath.endsWith(filename) ||
            (filename === 'projects.html' && /\/project-[^/]*\.html$/.test(currentPath));

        return [
            { name: 'Home', href: 'index.html', active: isActive('index.html') },
            { name: 'About Us', href: 'about.html', active: isActive('about.html') },
            { name: 'Services', href: 'services.html', active: isActive('services.html') },
            { name: 'Projects', href: 'projects.html', active: isActive('projects.html') },
            { name: 'Why Choose Us', href: 'why-choose-us.html', active: isActive('why-choose-us.html') },
            { name: 'Contact', href: 'contact.html', active: isActive('contact.html') },
            { name: 'Clients', href: 'clients.html', active: isActive('clients.html') }
        ];
    }

    /** Render navigation link */
    renderNavLink = (link) => `
        <a href="${link.href}" 
           class="text-sm lg:text-base font-semibold transition-colors ${link.active ? 'text-primary' : 'text-slate-600 dark:text-slate-300 hover:text-primary dark:hover:text-white'}"
           ${link.active ? 'aria-current="page"' : ''}>
            ${link.name}
        </a>
    `;

    /** Render mobile navigation link */
    renderMobileNavLink = (link) => `
        <a href="${link.href}" 
           class="text-base font-semibold px-4 py-2 rounded-lg transition-colors ${link.active ? 'bg-primary/10 text-primary' : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-surface-dark'}"
           ${link.active ? 'aria-current="page"' : ''}>
            ${link.name}
        </a>
    `;

    render() {
        const navLinks = this.getNavLinks();

        this.innerHTML = `
            <header class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex h-16 lg:h-20 items-center justify-between">
                    <div class="flex items-center gap-3">
                        <a href="index.html" class="flex items-center gap-3" aria-label="Cordon Blue Global Services - Home">
                            <div class="size-10 bg-white rounded-xl flex items-center justify-center overflow-hidden shrink-0 shadow-sm border border-slate-200/50">
                                <img alt="Cordon Blue Logo" class="w-full h-full object-contain p-0.5" src="./assets/images/logo_header.png" loading="eager"/>
                            </div>
                            <div class="flex flex-col">
                                <span class="text-lg md:text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">Cordon Blue</span>
                                <span class="text-[13px] md:text-sm text-slate-500 dark:text-slate-400 font-semibold leading-tight mt-0.5">Global Services Ltd.</span>
                            </div>
                        </a>
                    </div>

                    <nav class="hidden md:flex items-center gap-6" role="navigation" aria-label="Main navigation">
                        ${navLinks.map(this.renderNavLink).join('')}
                    </nav>

                    <div class="flex items-center gap-4">
                        <a href="contact.html" class="hidden sm:flex items-center justify-center rounded-xl bg-primary px-6 py-2.5 lg:px-8 lg:py-3 text-sm lg:text-base font-bold text-white hover:bg-primary/90 hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
                            Get a Quote
                        </a>
                        <button id="mobile-menu-button" class="md:hidden text-slate-900 dark:text-white p-2" aria-label="Toggle menu" aria-expanded="false" aria-controls="mobile-menu">
                            <span class="material-symbols-outlined" aria-hidden="true">&#xE5D2;</span>
                        </button>
                    </div>
                </div>
            </header>

            <!-- Mobile Menu -->
            <div id="mobile-menu" class="hidden md:hidden absolute top-20 left-0 w-full bg-white dark:bg-background-dark border-b border-slate-200 dark:border-white/5 z-50 transition-all duration-300 ease-in-out shadow-xl" role="dialog" aria-label="Mobile navigation">
                <nav class="flex flex-col p-4 space-y-4" aria-label="Mobile navigation links">
                    ${navLinks.map(this.renderMobileNavLink).join('')}
                    <a href="contact.html" class="flex items-center justify-center rounded-xl bg-primary px-6 py-3 text-base font-bold text-white hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 mt-2">
                        Get a Quote
                    </a>
                </nav>
            </div>
        `;
    }

    addEventListeners() {
        const button = this.querySelector('#mobile-menu-button');
        const menu = this.querySelector('#mobile-menu');

        if (button && menu) {
            button.addEventListener('click', () => {
                const isHidden = menu.classList.toggle('hidden');
                button.setAttribute('aria-expanded', !isHidden);

                const icon = button.querySelector('.material-symbols-outlined');
                if (icon) {
                    icon.textContent = isHidden ? '\uE5D2' : '\uE5CD';
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !menu.classList.contains('hidden')) {
                    menu.classList.add('hidden');
                    button.setAttribute('aria-expanded', 'false');
                    const icon = button.querySelector('.material-symbols-outlined');
                    if (icon) icon.textContent = '\uE5D2';
                    button.focus();
                }
            });
        }
    }
}

customElements.define('main-header', MainHeader);

class MainFooter extends HTMLElement {
    constructor() {
        super();
    }

    connectedCallback() {
        this.render();
        if (!document.getElementById('cb-quick-contact')) {
            const wrap = document.createElement('div');
            wrap.id = 'cb-quick-contact';
            wrap.className = 'fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3';
            wrap.innerHTML = `
                <a href="tel:+2348124141514" class="sm:hidden flex items-center justify-center w-14 h-14 rounded-full bg-primary text-white shadow-2xl" aria-label="Call Cordon Blue on +234 812 414 1514">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"/></svg>
                </a>
                <a href="https://wa.me/2348124141514?text=Hello%20Cordon%20Blue%2C%20I%20would%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" class="flex items-center gap-2 rounded-full bg-green-500 hover:bg-green-600 text-white p-4 shadow-2xl transition-all hover:scale-105" aria-label="Chat with Cordon Blue on WhatsApp">
                    <svg class="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                </a>`;
            document.body.appendChild(wrap);
        }
    }

    render() {
        const currentYear = new Date().getFullYear();

        this.innerHTML = `
            <footer class="bg-white dark:bg-background-dark py-20 border-t border-slate-200 dark:border-white/5">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="inline-block bg-white p-2 rounded-xl shadow-sm border border-slate-200/50 mb-12">
                        <img alt="Cordon Blue Global Services" loading="lazy" class="h-12 w-auto object-contain" src="./assets/images/logo_header.png"/>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 border-t border-slate-200 dark:border-white/5 pt-16">
                        <div class="space-y-6">
                            <div class="flex items-center gap-3">
                                <div class="flex items-center justify-center bg-primary p-1.5 rounded-lg" aria-hidden="true">
                                    <span class="material-symbols-outlined text-white text-xl">&#xE7EE;</span>
                                </div>
                                <span class="text-lg font-bold tracking-tight text-slate-900 dark:text-white uppercase">Cordon Blue</span>
                            </div>
                            <p class="text-slate-500 dark:text-slate-400 text-sm lg:text-base leading-relaxed">
                                A Lagos-based construction and project management company delivering civil works, energy infrastructure and architectural design across Nigeria.
                            </p>
                        </div>
                        <nav aria-label="Quick Links">
                            <h2 class="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Quick Links</h2>
                            <ul class="space-y-4 text-sm lg:text-base font-medium">
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="index.html">Home</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="about.html">About Us</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="services.html">Our Services</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="projects.html">Featured Projects</a></li>
                            </ul>
                        </nav>
                        <nav aria-label="Company Links">
                            <h2 class="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Company</h2>
                            <ul class="space-y-4 text-sm lg:text-base font-medium">
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="why-choose-us.html">Why Choose Us</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="contact.html">Contact Us</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="company-credentials.html">Company Credentials</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="privacy.html">Privacy Policy</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="terms.html">Terms of Service</a></li>
                                <li><a class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors" href="privacy.html#cookies" data-cookie-settings>Cookie settings</a></li>
                            </ul>
                        </nav>
                        <address class="not-italic">
                            <h2 class="font-bold text-slate-900 dark:text-white mb-6 uppercase tracking-widest text-xs">Contact Info</h2>
                            <ul class="space-y-4 text-sm lg:text-base">
                                <li class="flex items-start gap-3">
                                    <span class="material-symbols-outlined text-primary text-xl" aria-hidden="true">&#xF1DB;</span>
                                    <span class="flex flex-col gap-1">
                                        <span class="text-slate-500 dark:text-slate-400">174, Ikorodu Road, Onipanu, Lagos, Nigeria</span>
                                        <a href="https://www.google.com/maps?cid=12940631674347827240" target="_blank" rel="noopener noreferrer" class="text-primary font-semibold hover:underline">View on Google &amp; reviews</a>
                                    </span>
                                </li>
                                <li class="flex items-start gap-3">
                                    <span class="material-symbols-outlined text-primary text-xl" aria-hidden="true">&#xF0D4;</span>
                                    <span class="flex flex-col gap-1">
                                        <a href="tel:+2348124141514" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">+234 812 414 1514</a>
                                        <a href="tel:+2347075903337" class="text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">+234 707 590 3337</a>
                                    </span>
                                </li>
                                <li class="flex items-start gap-3">
                                    <span class="material-symbols-outlined text-primary text-xl" aria-hidden="true">&#xE159;</span>
                                    <a href="mailto:amer.k@cordonblueglobal.com" class="break-all text-slate-500 dark:text-slate-400 hover:text-primary transition-colors">amer.k@cordonblueglobal.com</a>
                                </li>
                                <li class="flex items-start gap-3">
                                    <a href="https://www.linkedin.com/company/cordon-blue-global-services-ltd" target="_blank" rel="noopener noreferrer" class="flex items-center gap-3 hover:text-primary transition-colors">
                                        <span class="material-symbols-outlined text-primary text-xl" aria-hidden="true">&#xE80D;</span>
                                        <span class="text-slate-500 dark:text-slate-400">LinkedIn</span>
                                    </a>
                                </li>
                            </ul>
                        </address>
                    </div>
                    <div class="mt-16 pt-8 border-t border-slate-200 dark:border-white/5 text-center text-sm text-slate-500 dark:text-slate-500">
                        <p>&copy; ${currentYear} Cordon Blue Global Services Ltd. All Rights Reserved.</p>
                    </div>
                </div>
            </footer>
        `;
    }
}

customElements.define('main-footer', MainFooter);

/* ------------------------------------------------------------------
 * Analytics with consent (Google Analytics 4)
 * Set GA_MEASUREMENT_ID to the property's "G-XXXXXXXXXX" ID to switch
 * analytics on. While it is empty, no banner is shown and nothing loads.
 * Nothing is loaded until the visitor accepts; the choice is stored in
 * localStorage and can be changed from "Cookie settings" in the footer.
 * ------------------------------------------------------------------ */
const GA_MEASUREMENT_ID = 'G-85CYWW5KTX';
const CB_CONSENT_KEY = 'cb-analytics-consent'; // 'granted' | 'denied'

function cbLoadAnalytics() {
    if (!GA_MEASUREMENT_ID || window.__cbGaLoaded) return;
    window.__cbGaLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
        ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
        analytics_storage: 'granted'
    });
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(s);

    // Count enquiry clicks as events
    document.addEventListener('click', (e) => {
        const a = e.target.closest && e.target.closest('a');
        if (!a) return;
        const href = a.getAttribute('href') || '';
        if (href.startsWith('https://wa.me/')) window.gtag('event', 'whatsapp_click');
        else if (href.startsWith('tel:')) window.gtag('event', 'phone_click');
        else if (href.startsWith('mailto:')) window.gtag('event', 'email_click');
        else if (href.endsWith('brochure.pdf')) window.gtag('event', 'brochure_download');
    });
    if (/\/thank-you\.html$/.test(location.pathname)) window.gtag('event', 'generate_lead');
}

function cbClearAnalyticsCookies() {
    const host = location.hostname;
    const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
    document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(name => /^_ga/.test(name)).forEach(name => {
        domains.forEach(d => {
            document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + (d ? '; domain=' + d : '');
        });
    });
}

function cbShowConsentBanner() {
    if (!GA_MEASUREMENT_ID || document.getElementById('cb-consent')) return;
    const bar = document.createElement('div');
    bar.id = 'cb-consent';
    bar.setAttribute('role', 'dialog');
    bar.setAttribute('aria-label', 'Cookie consent');
    bar.className = 'fixed inset-x-0 bottom-0 z-[60] bg-slate-900 text-white shadow-2xl';
    bar.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center gap-4">
            <p class="text-sm text-slate-300 flex-1">We use Google Analytics cookies to understand how visitors use this site, only if you allow it. See our <a href="privacy.html" class="underline text-white">Privacy Policy</a>.</p>
            <div class="flex gap-3 shrink-0">
                <button type="button" data-consent="denied" class="px-5 py-2.5 rounded-lg border border-slate-500 text-sm font-semibold hover:bg-slate-800">Decline</button>
                <button type="button" data-consent="granted" class="px-5 py-2.5 rounded-lg bg-primary text-sm font-bold hover:bg-primary-dark">Accept</button>
            </div>
        </div>`;
    bar.addEventListener('click', (e) => {
        const btn = e.target.closest('button[data-consent]');
        if (!btn) return;
        const choice = btn.getAttribute('data-consent');
        try { localStorage.setItem(CB_CONSENT_KEY, choice); } catch (err) { /* storage blocked */ }
        bar.remove();
        if (choice === 'granted') cbLoadAnalytics();
        else {
            cbClearAnalyticsCookies();
            if (window.__cbGaLoaded) location.reload(); // stop tracking that already started
        }
    });
    document.body.appendChild(bar);
}

function cbInitConsent() {
    if (!GA_MEASUREMENT_ID) return;
    let choice = null;
    try { choice = localStorage.getItem(CB_CONSENT_KEY); } catch (err) { /* storage blocked */ }
    if (choice === 'granted') cbLoadAnalytics();
    else if (choice === 'denied') cbClearAnalyticsCookies();
    else cbShowConsentBanner();
    document.addEventListener('click', (e) => {
        if (e.target.closest && e.target.closest('[data-cookie-settings]')) {
            e.preventDefault();
            try { localStorage.removeItem(CB_CONSENT_KEY); } catch (err) { /* ignore */ }
            cbShowConsentBanner();
        }
    });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', cbInitConsent);
else cbInitConsent();
