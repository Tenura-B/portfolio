export interface AboutStoryProps {
  title?: string;
  paragraphs?: React.ReactNode[];
}

const defaultParagraphs: React.ReactNode[] = [
  <>
    I started my journey as an <strong className="font-medium text-black">intern full stack developer</strong>{" "}
    at Sphiria Digital Studios. From there I grew into a trainee and then an associate role — taking on
    more ownership with every project, from database design and APIs to polished, responsive front ends.
  </>,
  <>
    Alongside that, I work remotely from Sri Lanka as a{" "}
    <strong className="font-medium text-black">frontend developer for Open Studio TV Inc.</strong>,
    collaborating with a US-based team across time zones.
  </>,
  <>
    I&apos;ve built tourism platforms with booking engines, e-commerce stores with full admin dashboards,
    and a hotel management SaaS. What ties them together is the same goal: products that feel simple to
    use and are solid underneath.
  </>,
];

export default function AboutStory({
  title = "my story",
  paragraphs = defaultParagraphs,
}: AboutStoryProps) {
  return (
    <section className="w-full bg-white text-black font-['Inter',Arial,sans-serif] antialiased pt-8 sm:pt-12 pb-12 sm:pb-16">
      <div className="max-w-[1850px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          <h2 className="lg:col-span-5 text-4xl sm:text-5xl md:text-[56px] font-medium text-zinc-900 tracking-[-0.045em] leading-[0.95]">
            {title}
          </h2>
          <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6">
            {paragraphs.map((p, i) => (
              <p
                key={i}
                className="text-[16px] sm:text-[18px] lg:text-[20px] text-zinc-600 leading-[1.6] tracking-[-0.015em]"
              >
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
