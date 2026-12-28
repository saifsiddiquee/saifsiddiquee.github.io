import React from 'react'
import {
  FlexGrid,
  Row,
  Column,
  Tile
} from '@carbon/react'
import {
  Code,
  Network_4 as ArchitectureIcon,
  Devices,
  UserMultiple
} from '@carbon/icons-react'

export function AboutSection() {
  const pillars = [
    {
      icon: ArchitectureIcon,
      title: 'Offline-first apps',
      desc: 'I store data on the device first with Room SQLite, then sync it with WorkManager, so no transactions are lost when the network is bad.'
    },
    {
      icon: Devices,
      title: 'Android and Flutter',
      desc: 'These are what I know best. I work with Clean Architecture, BLoC or Coroutines for state, and code split into modules.'
    },
    {
      icon: Code,
      title: 'Performance',
      desc: 'I track down memory problems and frozen screens (ANRs), and I have built fast-moving price feeds for financial and stock exchange apps.'
    },
    {
      icon: UserMultiple,
      title: 'Mentoring and code review',
      desc: 'I set code review standards, push for automated tests, and mentor junior engineers across several teams.'
    }
  ]

  return (
    <section id="about" className="portfolio-section">
      <FlexGrid>
        <Row>
          <Column sm={4} md={8} lg={16}>
            <span className="section-label">03 // About</span>
            <h2 className="section-title">About me</h2>
            <p className="section-desc">
              Who I am and how I like to work.
            </p>
          </Column>
        </Row>

        <Row style={{ alignItems: 'flex-start', rowGap: '2rem' }}>
          {/* Narrative Column */}
          <Column sm={4} md={8} lg={8}>
            <Tile style={{
              padding: '2rem',
              backgroundColor: 'var(--cds-layer-01)',
              border: '1px solid var(--cds-border-subtle)',
              height: '100%'
            }}>
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: 600,
                color: 'var(--cds-text-primary)',
                marginBottom: '1rem'
              }}>
                I build apps for places with bad internet.
              </h3>
              <p style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                color: 'var(--cds-text-secondary)',
                marginBottom: '1rem'
              }}>
                I'm Saif, a Senior Software Engineer in Dhaka, Bangladesh, with more than five years of experience building mobile apps for production. At BRAC IT Services I work on microfinance systems, where a dropped connection or a lost database row is a real problem for a loan officer in a remote village.
              </p>
              <p style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                color: 'var(--cds-text-secondary)',
                marginBottom: '1rem'
              }}>
                I prefer clear code to clever code, and I plan for things to fail from the start. I also treat the phone as a full part of the system, because it often has to keep working when it can't reach the server.
              </p>
              <p style={{
                fontSize: '1rem',
                lineHeight: 1.7,
                color: 'var(--cds-text-secondary)',
                margin: 0
              }}>
                In my own time I try out cross-platform frameworks, developer tools and new cloud services. I'm also into photography and competitive gaming.
              </p>
            </Tile>
          </Column>

          {/* Core Pillars Column */}
          <Column sm={4} md={8} lg={8}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {pillars.map((pillar, idx) => {
                const IconComponent = pillar.icon
                return (
                  <Tile
                    key={idx}
                    style={{
                      padding: '1.25rem',
                      backgroundColor: 'var(--cds-layer-01)',
                      border: '1px solid var(--cds-border-subtle)',
                      display: 'flex',
                      gap: '1rem',
                      alignItems: 'flex-start'
                    }}
                  >
                    <div style={{
                      padding: '0.625rem',
                      backgroundColor: 'var(--cds-layer-02)',
                      borderRadius: '4px',
                      color: 'var(--cds-link-primary, #0f62fe)',
                      flexShrink: 0
                    }}>
                      <IconComponent size={22} />
                    </div>
                    <div>
                      <h4 style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        color: 'var(--cds-text-primary)',
                        marginBottom: '0.25rem'
                      }}>
                        {pillar.title}
                      </h4>
                      <p style={{
                        fontSize: '0.875rem',
                        lineHeight: 1.5,
                        color: 'var(--cds-text-secondary)',
                        margin: 0
                      }}>
                        {pillar.desc}
                      </p>
                    </div>
                  </Tile>
                )
              })}
            </div>
          </Column>
        </Row>
      </FlexGrid>
    </section>
  )
}
