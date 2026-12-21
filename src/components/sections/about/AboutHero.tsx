import { Heading } from "@/components/ui/Heading";
import { HeroImage } from "@/components/ui/HeroImage";
import { Label } from "@/components/ui/Label";
import { Lines } from "@/components/ui/Lines";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { aboutHero } from "@/data/about";
import { toSrcSet } from "./ResponsiveImage";

/** Full-bleed studio photograph under the page title. */
export function AboutHero() {
  return (
    <section id="studio" className="section_about-hero">
      <div className="about-hero_media">
        <HeroImage src={aboutHero.image.src} sizes="100vw" srcSet={toSrcSet(aboutHero.image.srcSet)} />
      </div>
      <div className="about-hero_scrim" />
      <div className="about-hero_content">
        <SectionHeader center wrap={false}>
          <Label variant="light">{aboutHero.label}</Label>
          <Heading as="h1" size="h1" light center>
            <Lines lines={aboutHero.heading} />
          </Heading>
        </SectionHeader>
      </div>
    </section>
  );
}
