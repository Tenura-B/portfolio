export interface ProductsHeroProps {
  title?: string;
  description?: React.ReactNode;
}

export default function ProductsHero({
  title = "things I've built",
  description = (
    <>
      A handful of products I&apos;ve built for myself. Each one started as a problem I kept running
      into — sketched out in Figma first, then taken the rest of the way in code.
    </>
  ),
}: ProductsHeroProps) {
  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pt-4 sm:pt-6 pb-12 sm:pb-16">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <h1 className="text-5xl sm:text-6xl md:text-[66px] lg:text-[76px] font-medium text-zinc-900 tracking-[-0.045em] leading-[0.95]">
          {title}
        </h1>
        <p className="mt-5 sm:mt-6 max-w-[760px] text-[16px] sm:text-[18px] lg:text-[20px] text-zinc-600 leading-[1.6] tracking-[-0.015em]">
          {description}
        </p>
      </div>
    </section>
  );
}
