import { capabilities } from "@/lib/capabilities";

export default function Description() {
  return (
    <div
      id="about"
      className="grid grid-cols-12 gap-1 md:gap-2 lg:gap-4 w-full border-t border-foreground my-8 md:my-16 lg:my-16 pt-1 md:pt-2 lg:pt-4">
      <div className="col-span-12 md:col-span-9 text-lg md:text-3xl lg:text-3xl tracking-tight">
        Apostolos Karamanis is a Greece based, independent creative developer.
        His focus is compelling digital experiences, from large scale projects
        to small, focused ones.
        <br />
        <br />
        His work is grounded in a Computer Science background and shaped by
        years of building with modern web technologies.{" "}
        {/*<br />
        <br />*/}
        He is now starting an MSc in Computer Science and Engineering at{" "}
        <a href="https://www.dtu.dk/" className="btn-primary font-medium">
          DTU
        </a>{" "}
        in Copenhagen. Previously, he was a Full Stack Engineer at{" "}
        <a href="https://vidavo.eu/" className="btn-primary font-medium">
          Vidavo S.A.
        </a>
        <div className="hidden md:block">
          <br />
        </div>{" "}
        <div className="block md:hidden">
          <br />
        </div>
        Interested in working together?{" "}
        <a
          href="mailto:apostkaram@gmail.com"
          className="btn-primary font-medium"
        >
          Get in Touch
        </a>
        .
      </div>
      <div className="col-span-12 md:col-start-1 md:col-span-2 flex flex-col items-start text-start mt-4 md:mt-12">
        <div className="flex flex-col text- md:text-xl text-accent">
          <div className="text-xl md:text-2xl text-foreground font-medium">
            Capabilities
          </div>

          {capabilities.map((capability) => (
            <div key={capability}>{capability}</div>
          ))}
        </div>
      </div>
    </div>
  );
}
