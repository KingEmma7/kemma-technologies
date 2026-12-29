import {
  Hero,
  SelectedWork,
  QuoteAndBrief,
  Capabilities,
  Studio,
  ContactBand,
} from "@/components/site/Sections";

export default function ShowcaseHome() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Capabilities />
      <QuoteAndBrief />
      <Studio />
      <ContactBand />
    </>
  );
}
