import ProjectPageLayout from "@/components/project-page-layout";
import ProjectLink from "@/components/project-link";
import ProjectMeta from "@/components/project-meta";
import AutoplayVideo from "@/components/autoplay-video";
import Image from "next/image";

export default function GrideyeContent() {
  const media = (
    <>
      <div className="col-span-12 w-screen -ml-2 md:-ml-4 lg:-ml-8 aspect-[1920/1080] bg-[var(--color-grideye)] relative overflow-hidden">
        <AutoplayVideo
          src="/grideye/reel.mp4"
          poster="/grideye/reel-poster.webp"
          ariaLabel="GRIDEYE showreel - the Elia Group grid, an arson alert near Brussels, the alert on a phone, Claude's questions, the calculated cost and outage, the scenario on the map and the GRIDEYE eye"
          priority
          className="w-full h-full object-cover"
        />
      </div>
      <div className="col-span-12 w-full aspect-[2844/1528] bg-foreground relative">
        <Image
          src="/grideye/screenshot1.webp"
          alt="GRIDEYE live grid map - an Emergency alert for an arson attack on a 380 kV pylon near Brussels, the event on the grid map and its panel"
          fill
          className="object-cover bg-foreground"
        />
      </div>
      <div className="col-span-6 w-full aspect-[1640/1526] bg-foreground relative">
        <Image
          src="/grideye/screenshot2.webp"
          alt="GRIDEYE Emergency alert as a Slack push on a phone - inform the crisis cell now, with the nearest Elia 380 kV substation"
          fill
          sizes="50vw"
          className="object-cover bg-foreground"
        />
      </div>
      <div className="col-span-6 w-full aspect-[1640/1526] bg-foreground relative">
        <Image
          src="/grideye/screenshot3.webp"
          alt="GRIDEYE scenario chat - Claude lists the assets near the event and asks which asset fails, how much and for how long"
          fill
          sizes="50vw"
          className="object-cover bg-foreground"
        />
      </div>
      <div className="col-span-12 w-full aspect-[2844/1528] bg-foreground relative">
        <Image
          src="/grideye/screenshot4.webp"
          alt="GRIDEYE scenario chat - the answers, the scenario that the engine calculated, its cost for Elia and the buttons to run it on the map and open its report"
          fill
          className="object-cover bg-foreground"
        />
      </div>
      <div className="col-span-12 w-full aspect-[2844/1528] bg-foreground relative">
        <Image
          src="/grideye/screenshot5.webp"
          alt="GRIDEYE simulation - line 5384 near Brussels out of service, the new power flows on the grid and what replaces the lost power"
          fill
          className="object-cover bg-foreground"
        />
      </div>
      <div className="col-span-12 w-full aspect-[2844/1528] bg-foreground relative">
        <Image
          src="/grideye/screenshot6.webp"
          alt="GRIDEYE simulation - a substation near Doel lost in storm gusts, and the market model of the next 24 hours with the prices and border flows of Europe"
          fill
          className="object-cover bg-foreground"
        />
      </div>
    </>
  );

  const description = (
    <>
      A threat to a power grid rarely arrives as one clear alert. It is a news
      story in a different language, a court filing, a storm warning or an
      outage notice - and someone must decide which line or substation it puts
      at risk, and what that would cost.
      <br />
      <br />
      GRIDEYE, built for the Elia Group Security Risk Intelligence Challenge at
      the UltraHack Grid Infrastructure AI Hackathon 2026 in Brussels, puts
      these signals on one map of the Elia (Belgium) and 50Hertz (north-east
      Germany) grid. Each event gets an action level and a confidence from its
      sources. From an event, a scenario chat asks for the inputs, the engine
      calculates the result, and a PDF report gives it.
      <br />
      <br />
      Built as one system with a team of four, from the data pipeline to the
      map. A worker collects news in four languages, filings, weather forecasts
      and open grid data into Postgres, PostGIS and pgvector. A Python engine
      runs load flow on the 220-380 kV grid, N-1 screening and a market model,
      and calculates the delay and the cost.
      <br />
      <br />
      The final actionable result consists of two deliverables: a simulation of
      the grid response to the event, showing how the system would react in real
      time. And an automated summary report containing the simulation
      findings and possible future actions.
    </>
  );

  const footer = (
    <>
      <ProjectMeta label="My Role" items={["System Design", "Web Design"]} />
      <ProjectLink
        href="https://grideye.qaramanis.com"
        label="View Website"
        ariaLabel="Visit GRIDEYE website, opens in new tab"
        className="col-span-6 md:col-span-3 md:col-start-3"
      />
    </>
  );

  return (
    <ProjectPageLayout
      media={media}
      description={description}
      footer={footer}
    />
  );
}
