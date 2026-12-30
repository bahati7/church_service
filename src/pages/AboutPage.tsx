import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Heart,
  MapPin,
  Sparkles,
  Users,
} from 'lucide-react';
import { CHURCH_INFO, CORE_BELIEFS, HERO_IMAGES, LEADERS, MINISTRIES } from '../data/mockData';
import { SmartImage } from '../components/SmartImage';
import { useChurch } from '../context/ChurchContext';

export const AboutPage: React.FC = () => {
  const { openVisitModal } = useChurch();

  return (
    <div className="pt-20">
      {/* Banner */}
      <section className="relative overflow-hidden bg-[#0F172A] py-20 text-white sm:py-24">
        <SmartImage
          src={HERO_IMAGES.community}
          alt="Jehovah Nissi Church fellowship"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#0F172A]/85 to-[#0F172A]/50" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="section-eyebrow !text-amber-400">About Jehovah Nissi</span>
          <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Lifting Jesus as Our Banner Over Nairobi
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
            Rooted in {CHURCH_INFO.scripture}, Jehovah Nissi Church exists to help people across
            Kenya know God, find real community, discover purpose, and bless our city.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="surface-card p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500/15 text-[#D97706]">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[#0F172A] dark:text-white">Our Vision</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              To see Nairobi and East Africa transformed by resilient, Spirit-led disciples who
              carry the hope, justice, and joy of Jesus Christ into every home, campus, and
              marketplace.
            </p>
          </div>
          <div className="surface-card p-8 sm:p-10">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F172A] text-amber-400 dark:bg-amber-500/20">
              <Heart className="h-6 w-6" />
            </div>
            <h2 className="mt-5 text-2xl font-bold text-[#0F172A] dark:text-white">Our Mission</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              To gather warmly in worship, ground believers in Scripture, build authentic Life
              Groups, and serve vulnerable neighborhoods through compassionate outreach.
            </p>
          </div>
        </div>

        {/* Core Beliefs */}
        <div className="mt-16">
          <div className="max-w-2xl">
            <span className="section-eyebrow">What We Believe</span>
            <h2 className="section-title mt-2">Core Convictions</h2>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_BELIEFS.map((belief, idx) => (
              <div key={belief.title} className="surface-card p-6">
                <span className="text-xs font-extrabold tracking-widest text-[#D97706]">
                  0{idx + 1}
                </span>
                <h3 className="mt-2 text-lg font-bold text-[#0F172A] dark:text-white">
                  {belief.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {belief.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F2EDE4]/80 py-16 dark:bg-slate-900/50 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="section-eyebrow">Leadership & Elders</span>
              <h2 className="section-title mt-2">Shepherds Serving Our House</h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Placeholder pastoral profiles for client approval—ready to swap with final headshots
                and bios.
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {LEADERS.map((leader) => (
              <article key={leader.id} className="surface-card overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-slate-200 dark:bg-slate-800">
                  <SmartImage
                    src={leader.image}
                    alt={leader.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C28840] dark:text-amber-400">
                    {leader.department}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#0F172A] dark:text-white">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {leader.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Ministries */}
      <section id="ministries" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <span className="section-eyebrow">Get Involved</span>
          <h2 className="section-title mt-2">Our Ministries</h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            There is a place for your gifts, your story, and your whole family at Jehovah Nissi.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {MINISTRIES.map((m) => (
            <article
              key={m.slug}
              className="surface-card flex flex-col overflow-hidden sm:flex-row"
            >
              <div className="h-48 shrink-0 sm:h-auto sm:w-44">
                <SmartImage src={m.image} alt={m.name} className="h-full w-full object-cover object-top" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-[#0F172A] dark:text-white">{m.name}</h3>
                <p className="mt-1 text-xs font-semibold text-[#C28840] dark:text-amber-400">
                  {m.schedule}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {m.description}
                </p>
                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#D97706]" />
                    Led by {m.leader}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-[#D97706]" />
                    {m.location}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#0F172A] p-8 text-center text-white sm:flex-row sm:text-left sm:p-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-400">
              <Sparkles className="h-3.5 w-3.5" />
              Next Step
            </span>
            <h3 className="mt-1.5 text-2xl font-bold">Ready to Join Us This Sunday?</h3>
            <p className="mt-1 text-sm text-slate-300">
              Let our welcome team greet you at Kilimani or connect with a ministry lead.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <button type="button" onClick={openVisitModal} className="btn-primary">
              Plan Your Visit
            </button>
            <Link to="/contact" className="btn-glass">
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
