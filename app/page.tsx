import AboutMeLink from "@/components/about-me-link";
import Description from "@/components/description";
import WorksGrid from "@/components/works-grid";

export default function Home() {
  return (
    <div className="mt-4 md:mt-8 lg:mt-16">
      <AboutMeLink />
      <WorksGrid />
      <Description />
    </div>
  );
}
