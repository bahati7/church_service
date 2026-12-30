import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  Phone,
  Settings2,
  Youtube,
  Globe,
} from 'lucide-react';
import { Logo } from './Logo';
import { CHURCH_INFO } from '../data/mockData';
import { useChurch } from '../context/ChurchContext';

export const Footer: React.FC = () => {
  const { openVisitModal, openAdmin } = useChurch();

  return (
    <footer className="bg-[#0B1120] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo inverted />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              A warm, Spirit-led, contemporary church family in the heart of Nairobi, Kenya.
              Lifting Jesus high as our banner—<em className="text-amber-300/90">{CHURCH_INFO.scripture}</em>.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: Youtube, label: 'YouTube Channel', href: CHURCH_INFO.youtubeChannelUrl },
                { icon: Instagram, label: 'Instagram', href: 'https://instagram.com' },
                { icon: Globe, label: 'Website', href: '/' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-700/80 text-slate-300 transition-colors hover:border-amber-500 hover:bg-amber-500/15 hover:text-amber-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Sermons & Notes', to: '/sermons' },
                { label: 'Events & Calendar', to: '/events' },
                { label: 'Media Gallery', to: '/media' },
                { label: 'About & Beliefs', to: '/about' },
                { label: 'Online Giving', to: '/give' },
                { label: 'Contact & Prayer', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-[32px] items-center text-slate-300 transition-colors hover:text-amber-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sunday Times */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              Gather With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <div>
                  <p className="font-medium text-white">Sundays · 9:00 AM & 11:30 AM</p>
                  <p className="text-xs text-slate-400">East Africa Time (EAT)</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{CHURCH_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{CHURCH_INFO.phone} (Placeholder)</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                <span>{CHURCH_INFO.email}</span>
              </li>
            </ul>
          </div>

          {/* Call to action */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-400">
              New This Sunday?
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              Let us save you a seat, prepare kids check-in, and greet you with fresh Kenyan chai.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button type="button" onClick={openVisitModal} className="btn-primary w-full">
                Plan Your Visit
              </button>
              <button
                type="button"
                onClick={openAdmin}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-300"
              >
                <Settings2 className="h-3.5 w-3.5" />
                Demo: Church Admin Preview
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/90 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Jehovah Nissi Church, Nairobi. All rights reserved.</p>
          <p className="rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-amber-300">
            Interactive Client-Approval Proposal · Frontend Mock Data
          </p>
        </div>
      </div>
    </footer>
  );
};
