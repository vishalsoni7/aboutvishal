import { projectCta, type Flagship } from '../data/projects'
import { externalProps } from '../lib/links'
import BackPeekShot from './BackPeekShot'
import ProjectText from './ProjectText'
import layout from './DeploySection.module.css'
import styles from './AtmSection.module.css'

// Drawing left, text right (the Deploy layout), so the three flagships alternate sides.
// Buttons and note use the ATM section's styles; the download button comes first.
export default function BackPeekSection({
  project,
  standalone = false,
}: {
  project: Flagship
  standalone?: boolean // on its own page: h1 title, no link to itself
}) {
  return (
    <section
      id={project.id}
      className={`${layout.section} ${standalone ? layout.standalone : ''}`}
      aria-labelledby={`${project.id}-title`}
    >
      <div className={layout.visual} data-redline="BackPeekShot">
        <BackPeekShot />
      </div>
      <div className={layout.text}>
        <ProjectText project={project} accent="green" heading={standalone ? 'h1' : 'h2'}>
          {project.note && <p className={styles.note}>{project.note}</p>}
          <div className={styles.actions}>
            {project.downloadUrl && (
              <a
                href={project.downloadUrl}
                className="btn btn-primary"
                {...externalProps(project.downloadUrl)}
              >
                {projectCta.download}
              </a>
            )}
            {project.codeUrl && (
              <a
                href={project.codeUrl}
                className="btn btn-ghost"
                {...externalProps(project.codeUrl)}
              >
                {projectCta.code}
              </a>
            )}
            {!standalone && (
              <a href={project.page.path} className="btn btn-ghost">
                {projectCta.page}
              </a>
            )}
          </div>
        </ProjectText>
      </div>
    </section>
  )
}
