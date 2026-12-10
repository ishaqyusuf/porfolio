import Image from "next/image"

import { ExternalAnchor, Icon } from "@/components/showcase/icon"

const projects = [
  {
    title: "Smart Water Tank Monitor & Pump Controller",
    field: "Embedded controls",
    description:
      "An ESP32 controls a simulated pump while an Expo dashboard shows what happens when the sensor disconnects or Wi-Fi drops.",
    repository: "https://github.com/ishaqyusuf/smart-water-tank-controller",
    image: "/engineering/tank-dashboard.png",
    imageAlt: "Tank dashboard replay showing a simulated fill cycle",
  },
  {
    title: "Wall-Mounted Sink Bracket",
    field: "Structural simulation",
    description:
      "A FreeCAD study compares two bracket designs under the same simulated 300 N load. With a gusset, tip deflection fell from 0.532 to 0.011 mm.",
    repository: "https://github.com/ishaqyusuf/sink-bracket-cad-analysis",
    image: "/engineering/bracket-drawing.svg",
    imageAlt: "Dimensioned side and top views of both FreeCAD bracket designs",
  },
  {
    title: "Millwork BIM-to-Production Pipeline",
    field: "BIM and production data",
    description:
      "A 150 mm cabinet revision in a fictional IFC kitchen changes one line of a mock production order.",
    repository: "https://github.com/ishaqyusuf/millwork-bim-to-production",
    image: "/engineering/millwork-kitchen.png",
    imageAlt: "Rendered model of the sample IFC kitchen",
  },
]

export function EngineeringSection() {
  return (
    <section
      className="section engineering"
      id="engineering"
      aria-labelledby="engineering-title"
      data-nav="engineering"
    >
      <div className="wrap">
        <h2 id="engineering-title">Engineering projects</h2>
        <div className="engineering__grid">
          {projects.map((project) => (
            <article className="engineering__entry" key={project.repository}>
              <figure className="engineering__media">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 735px) 92vw, (max-width: 1440px) 29vw, 416px"
                />
              </figure>
              <div className="engineering__body">
                <p className="engineering__field">{project.field}</p>
                <h3>{project.title}</h3>
                <p className="engineering__description">{project.description}</p>
                <ExternalAnchor
                  className="engineering__link"
                  href={project.repository}
                  ariaLabel={`View ${project.title} on GitHub`}
                >
                  GitHub <Icon name="out" />
                </ExternalAnchor>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
