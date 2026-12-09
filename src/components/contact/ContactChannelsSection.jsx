import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_CHANNELS_DATA } from '../../data/contactData';
import { buildWhatsAppUrl, VERIFIED_CONTACT } from '../../data/contactInfo';
import { PRECISION_EASE } from '../MotionPrimitives';

function getChannelHref(type) {
  if (type === 'tel') return VERIFIED_CONTACT.phoneHref;
  if (type === 'whatsapp') return buildWhatsAppUrl(VERIFIED_CONTACT.defaultWhatsappMessage);
  return VERIFIED_CONTACT.emailHref;
}

function getChannelDisplayDetail(type) {
  if (type === 'tel') return VERIFIED_CONTACT.phoneDisplay;
  if (type === 'whatsapp') return 'WhatsApp Direct';
  return VERIFIED_CONTACT.email;
}

export function ContactChannelsSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      aria-labelledby="contact-channels-heading"
      className="border-b border-grid-line bg-contact-ivory py-16 font-manrope text-contact-charcoal lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono text-[11px] uppercase tracking-telemetry text-contact-royal">
            DIRECT CHANNELS
          </span>
          <h2
            id="contact-channels-heading"
            className="mt-3 font-editorial text-4xl font-semibold leading-[1.02] tracking-tight text-contact-charcoal sm:text-5xl"
          >
            {CONTACT_CHANNELS_DATA.heading}
          </h2>
        </div>

        <div className="mt-12">
          {CONTACT_CHANNELS_DATA.channels.map((channel, idx) => {
            const href = getChannelHref(channel.type);
            const isExternal = channel.type === 'whatsapp';
            const detail = getChannelDisplayDetail(channel.type);

            return (
              <div key={channel.index} className="relative">
                {/* Animated Horizontal Divider Line */}
                <motion.div
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.75, delay: idx * 0.08, ease: PRECISION_EASE }}
                  style={{ transformOrigin: 'left center' }}
                  className="h-px w-full bg-contact-charcoal/15"
                />

                <a
                  href={href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group grid items-center gap-6 px-2 py-8 transition-colors duration-300 hover:bg-white sm:px-4 lg:grid-cols-12 lg:py-10"
                >
                  {/* Oversized Editorial Numbering */}
                  <div className="lg:col-span-2">
                    <span className="font-editorial text-4xl font-semibold text-contact-charcoal/30 transition-colors duration-300 group-hover:text-contact-royal sm:text-5xl">
                      {channel.index}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="lg:col-span-6">
                    <h3 className="font-editorial text-2xl font-semibold text-contact-charcoal transition-colors duration-300 group-hover:text-contact-royal sm:text-3xl">
                      {channel.title}
                    </h3>
                    <p className="mt-2 max-w-lg text-sm leading-relaxed text-contact-charcoal/75 sm:text-base">
                      {channel.description}
                    </p>
                  </div>

                  {/* Action & Verified Endpoint */}
                  <div className="flex items-center justify-between gap-4 lg:col-span-4 lg:justify-end">
                    <div className="lg:text-right">
                      <span className="block font-mono text-[11px] uppercase tracking-wider text-contact-charcoal/55">
                        {detail}
                      </span>
                      <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-contact-charcoal transition-colors duration-300 group-hover:text-contact-royal sm:text-base">
                        <span>{channel.actionLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </a>
              </div>
            );
          })}

          <motion.div
            initial={prefersReduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.25, ease: PRECISION_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="h-px w-full bg-contact-charcoal/15"
          />
        </div>
      </div>
    </section>
  );
}
