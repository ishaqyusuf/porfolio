import Image from "next/image"

import { AccessExample } from "@/components/showcase/access-example"
import { security } from "@/lib/portfolio/content"

import styles from "./security.module.css"

export function SecuritySection() {
  return (
    <section
      className={`section ${styles.security}`}
      id="security"
      data-nav="security"
      aria-labelledby="security-title"
    >
      <div className="wrap">
        <div className={styles.top}>
          <h2 id="security-title">
            Cybersecurity <span>&amp; reverse engineering</span>
          </h2>
          <p>{security.intro}</p>
        </div>
        <div className={styles.feature}>
          <div>
            <small>HalaalVest · API authorization</small>
            <h3>
              Same login.
              <br />
              Different access.
            </h3>
            <p>{security.authorization}</p>
          </div>
          <AccessExample />
        </div>
        <div className={styles.cases}>
          {security.cases.map(({ label, title, body }) => (
            <article key={label}>
              <small>{label}</small>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <ul className={styles.tools} aria-label="Security tools">
          {security.tools.map(({ name, icon }) => (
            <li key={name}>
              <Image
                src={`/security/${icon}`}
                unoptimized
                width={42}
                height={42}
                alt=""
              />
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
