import { useState } from 'react'
import { useAutoAnimateReducedMotion } from '../../utils/useAutoAnimateReducedMotion'
import { Heading } from '@astryxdesign/core/Heading'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import { HStack } from '@astryxdesign/core/HStack'
import { Icon } from '@astryxdesign/core/Icon'
import { MetadataList, MetadataListItem } from '@astryxdesign/core/MetadataList'
import { Token } from '@astryxdesign/core/Token'
import { PROJECTS, MORE_PROJECTS } from '../../data/projects'

const ARCHIVE_FILTERS = [
  ['all', 'All'],
  ['crewai', 'CrewAI'],
  ['voice', 'Voice & Speech'],
  ['skills', 'Agent Skills'],
]

function matchesFilter(item, filter) {
  if (filter === 'all') return true
  const tag = item.tag.toLowerCase()
  if (filter === 'crewai') return tag.includes('crewai')
  if (filter === 'voice') return tag.includes('voice') || tag.includes('speech')
  return tag.includes('skill') || tag.includes('mcp')
}

export default function FeaturedSystems() {
  const [showArchive, setShowArchive] = useState(false)
  const [archiveFilter, setArchiveFilter] = useState('all')
  const [archiveParentRef] = useAutoAnimateReducedMotion({ duration: 220 })
  const [gridParentRef] = useAutoAnimateReducedMotion({ duration: 220 })

  const filteredArchive = MORE_PROJECTS.filter((item) => matchesFilter(item, archiveFilter))

  return (
    <section id="systems" className="mono-section" aria-labelledby="systems-title">
      <div className="monograph-container">
        <div className="section-header-row">
          <Heading level={2} id="systems-title" className="section-title">
            Featured AI &amp; Agentic Systems
          </Heading>
          <span className="section-index-meta">
            {PROJECTS.length} featured · {MORE_PROJECTS.length} archived
          </span>
        </div>
        <p className="section-subtitle">
          Solo-built repositories with test suites, documented failure modes, and known caveats.
        </p>

        <div className="systems-ledger">
          {PROJECTS.map((project, index) => (
            <article className="system-row" key={project.title}>
              <div className="system-row-inner">
                <div className="system-top">
                  <div className="system-id-row">
                      <img
                        src={project.icon}
                        alt=""
                        className="system-icon"
                        width="38"
                        height="38"
                      />
                    <div>
                      <div className="stage-code">
                        SYS-0{index + 1} · {project.tag}
                      </div>
                      <Heading level={3} className="editorial-heading system-title">
                        {project.title}
                      </Heading>
                    </div>
                  </div>

                  <Button
                    label="Source Repo"
                    aria-label={`${project.title} source code on GitHub (opens in new tab)`}
                    variant="secondary"
                    size="sm"
                    endContent={<Icon icon="externalLink" size="sm" />}
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                </div>

                <MetadataList
                  columns={3}
                  label={{ position: 'top' }}
                  className="system-metrics dl-reset"
                >
                  {project.metrics.map(([val, label]) => (
                    <MetadataListItem key={val + label} className="metric-box" label={val}>
                      {label}
                    </MetadataListItem>
                  ))}
                </MetadataList>

                <div className="system-prose">
                  <p>{project.desc}</p>
                  <p>{project.highlight}</p>
                </div>

                <div className="chip-row">
                  {project.stack.map((item, i) => (
                    <Token key={item} label={item} size="sm" color={i < 2 ? 'blue' : 'default'} />
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="systems-archive-block" ref={archiveParentRef}>
          <HStack justify="between" align="center" wrap="wrap" gap={2}>
            <div>
              <Heading level={3} className="editorial-heading">
                Extended Systems Archive ({MORE_PROJECTS.length} additional builds)
              </Heading>
              <p className="section-subtitle archive-subtitle">
                Portable agent skills, voice AI, speech synthesis, and CrewAI game builds.
              </p>
            </div>
            <Button
              label={showArchive ? 'Collapse Archive' : 'Expand Archive'}
              variant="secondary"
              size="sm"
              endContent={<Icon icon={showArchive ? 'arrowUp' : 'chevronDown'} size="sm" />}
              onClick={() => setShowArchive((prev) => !prev)}
              aria-expanded={showArchive}
              aria-controls="systems-archive-reveal"
            />
          </HStack>

          {showArchive && (
            <div className="archive-reveal" id="systems-archive-reveal">
              <HStack gap={1.5} wrap="wrap" role="group" aria-label="Filter archive by category">
                {ARCHIVE_FILTERS.map(([key, label]) => (
                  <Button
                    key={key}
                    label={label}
                    variant={archiveFilter === key ? 'primary' : 'ghost'}
                    size="sm"
                    aria-pressed={archiveFilter === key}
                    onClick={() => setArchiveFilter(key)}
                  />
                ))}
              </HStack>

              <div className="editorial-ledger-grid" ref={gridParentRef}>
                {filteredArchive.map((item) => (
                  <article className="ledger-entry" key={item.title}>
                    <div>
                      <HStack justify="between" align="center" gap={2} className="ledger-head">
                        <HStack align="center" gap={2}>
                          <img
                            src={item.icon}
                            alt=""
                            className="archive-icon"
                            width="24"
                            height="24"
                          />
                          <Badge variant="neutral" label={item.tag} />
                        </HStack>
                        <Button
                          label="Repo"
                          aria-label={`${item.title} repository on GitHub (opens in new tab)`}
                          variant="ghost"
                          size="sm"
                          endContent={<Icon icon="externalLink" size="sm" />}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      </HStack>
                      <Heading level={4} className="editorial-heading">
                        {item.title}
                      </Heading>
                      <p className="ledger-body-copy">{item.body}</p>
                    </div>

                    <div className="chip-row chip-row--flush">
                      {item.stack.map((tech) => (
                        <Token key={tech} label={tech} size="sm" />
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
