'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Globe, Shield } from 'lucide-react';
import { useLanguage } from '@/components/language-provider';

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="bg-white text-nordic-navy py-40 px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-20 mb-40">
          <div className="md:col-span-5">
            <Link href="/" className="inline-block mb-16">
              <Image
                src="/images/Nordic Handyman Logo.png"
                alt="Nordic Handyman"
                width={220}
                height={50}
              />
            </Link>
            <p className="text-slate-400 font-light text-xl max-w-md leading-relaxed font-serif italic mb-12">
              {t.footer.about}
            </p>
            <div className="flex gap-8">
              <div className="w-12 h-12 border border-slate-100 flex items-center justify-center text-slate-300 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-500 cursor-pointer">
                 <Globe className="w-4 h-4" />
              </div>
              <div className="w-12 h-12 border border-slate-100 flex items-center justify-center text-slate-300 hover:text-nordic-gold hover:border-nordic-gold transition-all duration-500 cursor-pointer">
                 <Shield className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12">
            <div className="space-y-10">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">{lang === 'da' ? 'Navigation' : 'Navigation'}</h5>
              <ul className="space-y-6 text-xs font-bold uppercase tracking-[0.2em] text-nordic-navy/40">
                <li><Link href="/#services" className="hover:text-nordic-gold transition-colors">{lang === 'da' ? 'Services' : 'Services'}</Link></li>
                <li><Link href="/om-os" className="hover:text-nordic-gold transition-colors">{lang === 'da' ? 'Om os' : 'About us'}</Link></li>
                <li><Link href="/kontakt" className="hover:text-nordic-gold transition-colors">{lang === 'da' ? 'Kontakt' : 'Contact'}</Link></li>
              </ul>
            </div>
            <div className="space-y-10">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">{lang === 'da' ? 'Kontor' : 'Office'}</h5>
              <p className="text-slate-400 text-sm font-light leading-loose font-sans">
                Strandvejen 100<br/>2900 Hellerup<br/>Danmark
              </p>
            </div>
            <div className="space-y-10 col-span-2 md:col-span-1">
              <h5 className="text-[11px] uppercase tracking-[0.4em] font-bold text-nordic-gold">Concierge</h5>
              <p className="text-slate-400 text-sm font-light leading-loose font-sans">
                +45 71 87 33 67<br/>nordichandymandk@gmail.com
              </p>
            </div>
          </div>
        </div>

        <div className="pt-16 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-12 text-slate-300 text-[10px] font-bold uppercase tracking-[0.5em]">
          <p>© 2026 Nordic Handyman. {t.footer.rights}</p>
          <div className="flex gap-16">
            <Link href="/kontakt" className="hover:text-nordic-gold cursor-pointer transition-colors">{lang === 'da' ? 'Privatliv' : 'Privacy'}</Link>
            <Link href="/kontakt" className="hover:text-nordic-gold cursor-pointer transition-colors">Cookies</Link>
            <Link href="/kontakt" className="hover:text-nordic-gold cursor-pointer transition-colors">Legal</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
