import Image from "next/image";

export interface AboutHeroProps {
  greeting?: string;
  intro?: React.ReactNode;
  imageSrc?: string;
  imageAlt?: string;
}

export default function AboutHero({
  greeting = "Hey there",
  intro = (
    <>
      I&apos;m Tenura — a product engineer from Sri Lanka who turns ideas into fast,
      thoughtful web products, from the database all the way to the last pixel.
    </>
  ),
  imageSrc = "/images/njj.webp",
  imageAlt = "Tenura Wijesooriya working at his desk",
}: AboutHeroProps) {
  return (
    <section
      id="about"
      className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pt-4 sm:pt-6 pb-8 sm:pb-10"
    >
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        {/* Greeting + Intro */}
        <div className="mb-8 sm:mb-10 lg:mb-12">
          <p className="text-sm sm:text-base font-medium text-zinc-500 tracking-tight">
            {greeting}
          </p>
          <h1 className="mt-3 sm:mt-4 w-full text-[26px] sm:text-[34px] md:text-[40px] lg:text-[46px] xl:text-[52px] font-medium text-black leading-[1.15] tracking-[-0.04em]">
            {intro}
          </h1>
        </div>

        {/* Image */}
        <div className="relative w-full aspect-[4/3] sm:aspect-[2/1] rounded-[24px] overflow-hidden bg-zinc-900">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            className="object-cover object-[70%_bottom] sm:object-bottom"
            sizes="(max-width: 1850px) 100vw, 1850px"
          />
        </div>
      </div>
    </section>
  );
}
