import { ArrowUpRight, SealCheck } from '@phosphor-icons/react';
import { SITE_META } from '../data/catalog';
import { SakugaButton } from './SakugaButton';

export function CreditSection() {
  const { credit } = SITE_META;

  return (
    <section
      aria-label="Curator credit"
      className="bg-[#FFFFFF] border-2 border-[#101214] rounded-[14px] p-5 sm:p-7 shadow-[6px_6px_0_#D2D7D0]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4 sm:gap-5">
          {/* Cropped X profile avatar with machined carbon ring */}
          <a
            href={credit.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative shrink-0 block rounded-full p-[3px] bg-[#101214] shadow-[4px_4px_0_#D92B12] transition-transform duration-200 hover:-translate-y-0.5"
            aria-label={`Visit ${credit.displayName} (${credit.handle}) on X`}
          >
            <img
              src={credit.avatarSrc}
              alt={`${credit.displayName} (${credit.handle}) avatar`}
              width={68}
              height={68}
              className="w-[62px] h-[62px] sm:w-[68px] sm:h-[68px] rounded-full object-cover block bg-[#E9ECE6]"
            />
          </a>

          <div>
            <div className="font-mono-tech text-[11px] font-bold uppercase tracking-[0.1em] text-[#D92B12]">
              CREDIT // CURATED EDITION
            </div>

            <div className="flex items-center gap-2 mt-1 flex-wrap">
              <h2 className="font-display text-[24px] sm:text-[26px] font-black tracking-[-0.03em] leading-none text-[#101214]">
                {credit.displayName}
              </h2>
              <SealCheck
                size={22}
                weight="fill"
                className="text-[#D92B12]"
                aria-label="Verified profile"
              />
              <span className="font-mono-tech text-[13px] font-semibold text-[#4B525A]">
                {credit.handle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 mt-2.5">
              {credit.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono-tech text-[11px] font-semibold px-2.5 py-1 rounded-[6px] bg-[#F3F4F1] border border-[#C5CBC3] text-[#2B3036]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center">
          <SakugaButton
            variant="primary"
            href={credit.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            playSfx={true}
            ariaLabel={`Follow ${credit.handle} on X`}
          >
            <span className="inline-flex items-center gap-2">
              <span>Follow {credit.handle}</span>
              <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
            </span>
          </SakugaButton>
        </div>
      </div>
    </section>
  );
}
