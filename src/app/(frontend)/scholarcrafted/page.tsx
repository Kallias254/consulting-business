'use client'

import React, { useState, useCallback } from 'react'
import {
  Container,
  Title,
  Text,
  Button,
  Group,
  Stack,
  Box,
  SimpleGrid,
  Divider,
  rem,
  useMantineTheme,
  Accordion,
  UnstyledButton,
} from '@mantine/core'
import { Navbar } from './_components/Navbar'
import { Footer } from './_components/Footer'
import { EditorialCard } from './_components/EditorialPrimitives'
import Link from 'next/link'
import {
  IconArrowRight,
  IconChevronRight,
  IconCheck,
  IconShieldCheck,
  IconEdit,
  IconLock,
  IconFileInvoice,
} from '@tabler/icons-react'

import { SECTION_SPACING } from '@/layout'

const homeFaqs = [
  {
    q: 'Should I have my manuscript edited even if I already used a grammar or AI tool?',
    a: 'Yes. Automated tools catch surface typos, but they cannot judge whether your argument holds together for a peer reviewer, whether your chapters pace cleanly for a university press, or whether phrasing reads generically. Every pass at ScholarCrafted is 100% human-led, keeping your voice authoritative, original, and committee-defensible.',
  },
  {
    q: 'Is working with ScholarCrafted permitted by my university, committee, and target publisher?',
    a: 'Yes, completely. Developmental editing, structural copyediting, reference verification, indexing, and production formatting are standard academic practices welcomed by graduate schools and major presses (including Routledge, Cognella, Oxford, Cambridge, and leading journals). We operate under a strict non-ghostwriting policy: you remain the sole intellectual author of your work.',
  },
  {
    q: 'How does pricing and your milestone proposal work?',
    a: 'Rather than charging unpredictable micro-word add-ons, ScholarCrafted provides a single integrated milestone proposal with transparent fixed pricing tailored to your project. Standard engagements are structured as 50% upfront to reserve schedule and 50% upon delivery of your submission-ready files.',
  },
  {
    q: 'How do we get started if my draft or book idea is still rough?',
    a: 'You do not need a polished draft to reach out. Share where the project stands (rough chapter count, word count, target journal/press/funder, and deadline) or schedule an Intro Session. Within 24 hours, you receive a clear milestone plan with exact deliverables, timeline, and pricing.',
  },
  {
    q: 'What is your typical turnaround time, and can you meet tight deadlines?',
    a: 'Standard journal articles and grant packets typically turn around in 5 to 10 business days depending on scope. Book proposals, monographs, and multi-author handbooks follow an agreed milestone calendar. Expedited scheduling for urgent defense or R&R windows is available upon request.',
  },
  {
    q: 'Do you support follow-up revisions when reviewers or editors respond?',
    a: 'Yes. Full project engagements include 365-day revision coverage. When your advisor, committee, press editor, or peer reviewers return comments, you can send updated sections back for follow-up alignment passes without starting from scratch.',
  },
  {
    q: 'Can departmental budgets, startup funds, or research grants cover the fee?',
    a: 'Yes. Many faculty and researchers use startup funds, departmental allocations, book subventions, or research grant budgets to cover editorial and production support. We provide itemized institutional invoices and W-9 documentation.',
  },
  {
    q: 'How do you protect manuscript confidentiality and intellectual property?',
    a: 'We sign strict Non-Disclosure & Confidentiality Agreements (NDAs) prior to reviewing unpublished materials. Your drafts, data, and unpublished findings remain strictly private, are never shared with third parties, and are never uploaded for AI model training.',
  },
]

// ─── Homepage Situation Selector (6 Calm, Real-World Starting Points) ────────

const homeNeeds = [
  {
    id: 'journal-article',
    label: 'Turning a draft or dissertation chapter into a sharp journal article',
    subLabel: 'Journal Articles · Argument framing, length tightening & house-style fit',
    serviceIds: ['track_a'],
    recommended: 'track_a',
  },
  {
    id: 'revise-resubmit',
    label: 'Navigating a Revise & Resubmit (R&R) or tough committee feedback',
    subLabel: 'R&R Strategy · Point-by-point response matrix & diplomatic revision',
    serviceIds: ['track_a'],
    recommended: 'track_a',
  },
  {
    id: 'book-proposal',
    label: 'Shaping a book proposal or monograph for an academic press',
    subLabel: 'Books & Press · Acquisition prospectus, chapter arc & sample polish',
    serviceIds: ['track_b'],
    recommended: 'track_b',
  },
  {
    id: 'edited-handbook',
    label: 'Coordinating a multi-author edited handbook, proofs, or index',
    subLabel: 'Edited Volumes · Contributor alignment, style uniformity & press indexing',
    serviceIds: ['track_b'],
    recommended: 'track_b',
  },
  {
    id: 'grant-fellowship',
    label: 'Assembling a grant or fellowship application on a hard deadline',
    subLabel: 'Grants & Fellowships · Rubric alignment, narrative polish & formatting',
    serviceIds: ['track_c'],
    recommended: 'track_c',
  },
  {
    id: 'outside-clarity',
    label: 'Too close to the draft — needing an outside reader for clarity & citations',
    subLabel: 'Structural Clarity · Coherence audit, line editing & reference verification',
    serviceIds: ['track_a', 'track_b'],
    recommended: 'track_a',
  },
]

const homeServices: Record<
  string,
  {
    badge: string
    title: string
    desc: string
    link: string
    cta: string
    detailsLink: string
  }
> = {
  track_a: {
    badge: 'JOURNAL ARTICLES & R&RS',
    title: 'Journal Articles & R&R Strategy',
    desc: 'Bring fresh, rational perspective to your argument before editors or reviewers see it. We sharpen contribution framing, map reviewer feedback into clear point-by-point response matrices, and verify citations and house style.',
    link: '/order?track=a',
    cta: 'Prepare Your Submission',
    detailsLink: '/services/thesis-to-journal',
  },
  track_b: {
    badge: 'BOOKS & EDITED HANDBOOKS',
    title: 'Books, Press Proposals & Edited Handbooks',
    desc: 'Take the production weight off your desk — from acquisition book proposals (Routledge, Cognella, Oxford, Cambridge) and dissertation-to-monograph restructuring to 15–25+ contributor handbook coordination, galley proofs, and indexing.',
    link: '/order?track=b',
    cta: 'Plan Your Book Project',
    detailsLink: '/services/monograph-architecture',
  },
  track_c: {
    badge: 'GRANTS & FELLOWSHIPS',
    title: 'Grant & Fellowship Production',
    desc: 'Built for individual fellows and collaborative research teams working toward firm agency cutoffs. Narrative alignment to reviewer rubrics, multi-author voice cohesion, agency compliance, and institutional W-9 invoicing.',
    link: '/order?type=grant',
    cta: 'Plan Your Grant Packet',
    detailsLink: '/services/grant-fellowship-production',
  },
}

// ─── SECTION: Three Core Outcome Tracks (Matches Navbar 1:1) ─────────────────

function ThreeOutcomeTracksSection({ active }: { active: Record<string, string> }) {
  const tracks = [
    {
      eyebrow: 'TRACK 01 · JOURNALS',
      title: 'Journal Articles & R&R Strategy',
      desc: 'For researchers and faculty preparing peer-reviewed submissions or navigating major revisions.',
      features: [
        'Sharp contribution framing & dissertation-to-article extraction',
        'Target journal Aims & Scope alignment & cover memos',
        'Point-by-point R&R reviewer response matrices',
        'House style compliance, anonymization & DOI/reference checks',
        '365-day follow-up coverage for subsequent review rounds',
      ],
      orderHref: '/order?track=a',
      detailsHref: '/services/thesis-to-journal',
      cta: 'Explore Journals & R&R',
      featured: true,
    },
    {
      eyebrow: 'TRACK 02 · BOOKS & VOLUMES',
      title: 'Books, Proposals & Edited Handbooks',
      desc: 'For book authors and volume editors moving manuscripts smoothly from proposal to signed contract and press-ready proofs.',
      features: [
        'Acquisition proposals, competitor matrices & sample chapters',
        'Multi-author handbook coordination (style, pacing & deadlines)',
        'Monograph restructuring & chapter-to-chapter narrative flow',
        'End-to-end book production through final galley proofs',
        'Press-grade back-of-book indexing & institutional invoicing',
      ],
      orderHref: '/order?track=b',
      detailsHref: '/services/monograph-architecture',
      cta: 'Explore Books & Handbooks',
      featured: false,
    },
    {
      eyebrow: 'TRACK 03 · FUNDING',
      title: 'Grants & Fellowships',
      desc: 'For faculty PIs and fellows assembling high-stakes funding packets under firm institutional or agency deadlines.',
      features: [
        'Narrative alignment directly to funder & reviewer rubrics',
        'Cohesive voice across multi-PI & collaborative sections',
        'Page-limit tightening without losing technical depth',
        'Agency formatting, biosketch & reference compliance',
        'Itemized institutional invoices & W-9 documentation',
      ],
      orderHref: '/order?type=grant',
      detailsHref: '/services/grant-fellowship-production',
      cta: 'Explore Grants & Fellowships',
      featured: false,
    },
  ]

  return (
    <Box
      id="outcome-tracks"
      component="section"
      py={SECTION_SPACING}
      bg={active.background}
    >
      <Container size={1340} px={{ base: 'md', sm: 'xl' }}>
        <Stack gap={rem(48)}>
          <Box style={{ maxWidth: 740 }}>
            <Text
              size="xs"
              fw={700}
              c={active.accent}
              style={{
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
              }}
            >
              THREE DEDICATED LANES
            </Text>
            <Title
              order={2}
              mt="xs"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: active.primary,
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Clear support built around what you&rsquo;re publishing.
            </Title>
            <Text size="md" mt="md" c="dimmed" lh={1.75} style={{ maxWidth: '64ch' }}>
              Each lane follows its own editorial and production standards — whether you&rsquo;re submitting a peer-reviewed article, steering a book or edited volume, or finalizing a grant packet.
            </Text>
          </Box>

          <SimpleGrid cols={{ base: 1, md: 3 }} spacing={rem(24)}>
            {tracks.map((track) => (
              <EditorialCard
                key={track.eyebrow}
                p={{ base: rem(26), sm: rem(32) }}
                bg={active.surface}
                featured={track.featured}
                style={{ height: '100%' }}
              >
                <Box style={{ display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                  <Box>
                    <Title
                      order={3}
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: rem(22),
                        color: active.primary,
                        fontWeight: 700,
                        lineHeight: 1.25,
                      }}
                    >
                      {track.title}
                    </Title>
                    <Text size="sm" c="dimmed" mt={rem(10)} lh={1.65}>
                      {track.desc}
                    </Text>

                    <Divider color={`${active.primary}10`} my={rem(20)} />

                    <Stack gap={rem(10)} mb={rem(28)}>
                      {track.features.map((feat, idx) => (
                        <Group key={idx} gap="xs" align="flex-start" wrap="nowrap">
                          <IconCheck size={15} color={active.accent} style={{ flexShrink: 0, marginTop: rem(3) }} />
                          <Text size="xs" c={active.primary} lh={1.55}>
                            {feat}
                          </Text>
                        </Group>
                      ))}
                    </Stack>
                  </Box>

                  <Box mt="auto">
                    <Link href={track.detailsHref} style={{ textDecoration: 'none', display: 'block' }}>
                      <Button
                        fullWidth
                        size="md"
                        radius={0}
                        variant={track.featured ? 'filled' : 'outline'}
                        rightSection={<IconArrowRight size={16} />}
                        style={
                          track.featured
                            ? {
                                backgroundColor: active.accent,
                                color: '#ffffff',
                                fontWeight: 600,
                                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                                letterSpacing: '0.04em',
                                height: rem(46),
                              }
                            : {
                                borderColor: active.primary,
                                color: active.primary,
                                fontWeight: 600,
                                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                                letterSpacing: '0.04em',
                                height: rem(46),
                              }
                        }
                      >
                        {track.cta}
                      </Button>
                    </Link>
                  </Box>
                </Box>
              </EditorialCard>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  )
}

// ─── SECTION: Consultative Scoping Callout ───────────────────────────────────

function FacultyScopingBanner({ active }: { active: Record<string, string> }) {
  return (
    <Box
      id="project-scoping"
      component="section"
      py={{ base: rem(56), md: rem(76) }}
      bg={active.primary}
      style={{ position: 'relative', overflow: 'hidden' }}
      data-dark-bg="true"
    >
      <Box
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 60% 50% at 80% 50%, ${active.accent}18, transparent 70%)`,
          pointerEvents: 'none',
        }}
      />
      <Container size={1240} px={{ base: 'md', sm: 'xl' }} style={{ position: 'relative', zIndex: 1 }}>
        <SimpleGrid cols={{ base: 1, md: 12 }} spacing={{ base: rem(28), md: rem(48) }} style={{ alignItems: 'center' }}>
          <Stack gap="md" style={{ gridColumn: 'span 7' }} className="scoping-left">
            <Text
              size="xs"
              fw={700}
              style={{
                color: active.accent,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
              }}
            >
              CLEAR SCOPE BEFORE YOU COMMIT
            </Text>
            <Title
              order={2}
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.75rem, 3vw, 2.35rem)',
                color: '#ffffff',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Know the scope, timeline, and fee within 24 hours.
            </Title>
            <Text size="sm" style={{ color: 'rgba(255,255,255,0.82)', maxWidth: '56ch' }} lh={1.75}>
              Share your manuscript, book concept, or deadline and receive a single fixed-fee proposal with confirmed delivery dates — W-9 and institutional grant invoicing ready.
            </Text>
          </Stack>

          <Stack gap="sm" style={{ gridColumn: 'span 5' }} className="scoping-right">
            <Link href="/order" style={{ textDecoration: 'none', width: '100%' }}>
              <Button
                fullWidth
                size="md"
                radius={0}
                rightSection={<IconArrowRight size={16} />}
                style={{
                  backgroundColor: active.accent,
                  color: '#ffffff',
                  fontWeight: 700,
                  height: rem(50),
                  fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  letterSpacing: '0.04em',
                }}
              >
                Request a Project Scope
              </Button>
            </Link>
            <a
              href="https://calendly.com/misedajoseph-30-minutes-call/discovery-session"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', width: '100%' }}
            >
              <Button
                fullWidth
                size="md"
                radius={0}
                variant="outline"
                style={{
                  borderColor: 'rgba(255,255,255,0.34)',
                  color: '#ffffff',
                  fontWeight: 600,
                  height: rem(48),
                  fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  letterSpacing: '0.04em',
                }}
              >
                Schedule an Intro Session
              </Button>
            </a>
            <Text size="xs" ta="center" mt={rem(4)} style={{ color: 'rgba(255,255,255,0.68)', letterSpacing: '0.03em' }}>
              365-day revision coverage
            </Text>
          </Stack>
        </SimpleGrid>
      </Container>
      <style>{`
        @media (max-width: 62em) {
          .scoping-left, .scoping-right { grid-column: span 1 !important; }
        }
      `}</style>
    </Box>
  )
}

// ─── SECTION: Universal 4-Stage Calm Editorial Process ───────────────────────

function HowWeWorkSection({ active }: { active: Record<string, string> }) {
  const steps = [
    {
      num: '01',
      title: 'Share Where Things Stand',
      desc: 'Send your draft, proposal, or goals — or start with an Intro Session. No polished outline or pre-formatting required.',
    },
    {
      num: '02',
      title: 'Fixed 24-Hour Milestone Plan',
      desc: 'Receive a straightforward scope, timeline, and fixed fee matched to your target journal, press, or funder.',
    },
    {
      num: '03',
      title: 'Editorial & Production Passes',
      desc: 'Structural clarity, prose calibration, citation verification, or contributor coordination — every edit tracked transparently in Word or LaTeX.',
    },
    {
      num: '04',
      title: 'Submission-Ready Delivery & Follow-Through',
      desc: 'Clean final files ready for print, review, or submission — backed by 365-day revision coverage when editors or reviewers respond.',
    },
  ]

  return (
    <Box
      id="how-we-work"
      component="section"
      py={SECTION_SPACING}
      bg={active.background}
    >
      <Container size={1340} px={{ base: 'md', sm: 'xl' }}>
        <Stack gap={rem(36)}>
          <Box style={{ maxWidth: 780 }}>
            <Text
              size="xs"
              fw={700}
              c={active.accent}
              style={{
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
              }}
            >
              HOW WE WORK
            </Text>
            <Title
              order={2}
              mt="xs"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: active.primary,
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Four clear stages from draft to submission-ready.
            </Title>
            <Text size="md" mt="md" c="dimmed" lh={1.75} style={{ maxWidth: '66ch' }}>
              You work directly with a dedicated editorial partner — never bounced through anonymous proofreading queues. Every edit arrives transparently in Track Changes, calibrated to the standards of your target journal, university press, or funding agency.
            </Text>
          </Box>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing={rem(18)}>
            {steps.map((stg, i) => (
              <Box
                key={i}
                p={rem(22)}
                bg={active.surface}
                style={{
                  border: `1px solid ${active.primary}12`,
                  borderTop: `3px solid ${i === 0 ? active.accent : `${active.primary}22`}`,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: rem(8),
                  transition: 'transform 0.25s ease, border-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px)'
                  e.currentTarget.style.borderTopColor = active.accent
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.borderTopColor = i === 0 ? active.accent : `${active.primary}22`
                }}
              >
                <Text
                  size="xs"
                  fw={700}
                  c={active.accent}
                  style={{ letterSpacing: '0.12em', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
                >
                  {stg.num}
                </Text>
                <Text
                  fw={700}
                  size="sm"
                  c={active.primary}
                  style={{ lineHeight: 1.35, minHeight: rem(38) }}
                >
                  {stg.title}
                </Text>
                <Text size="xs" c="dimmed" lh={1.6} style={{ flex: 1 }}>
                  {stg.desc}
                </Text>
              </Box>
            ))}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  )
}

// ─── SECTION: Honest Standards Bar ───────────────────────────────────────────

function AcademicStandardsBar({ active }: { active: Record<string, string> }) {
  return (
    <Box
      py={rem(36)}
      bg={active.primary}
      style={{ color: '#ffffff', borderTop: `1px solid ${active.primary}20` }}
      data-dark-bg="true"
    >
      <Container size={1340} px={{ base: 'md', sm: 'xl' }}>
        <SimpleGrid cols={{ base: 2, sm: 4 }} spacing={{ base: 'lg', md: 'xl' }}>
          {[
            { val: '100% Human', label: 'Dedicated Partner · Track Changes' },
            { val: '24 Hours', label: 'Clear Fixed Milestone Proposal' },
            { val: 'Strict NDA', label: 'Confidential & Author-Owned Voice' },
            { val: '3 Lanes', label: 'Journals · Books & Handbooks · Grants' },
          ].map((stat, i) => (
            <Box
              key={i}
              className={`trust-bar-item trust-bar-item-${i}`}
              style={{
                borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.14)' : undefined,
                paddingLeft: i > 0 ? rem(24) : 0,
              }}
            >
              <Text
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.5rem, 2.4vw, 2.05rem)',
                  fontWeight: 700,
                  color: '#ffffff !important',
                  lineHeight: 1.1,
                }}
              >
                {stat.val}
              </Text>
              <Text
                size="xs"
                fw={600}
                mt={rem(6)}
                style={{
                  fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  letterSpacing: '0.03em',
                  color: 'rgba(255,255,255,0.82) !important',
                }}
              >
                {stat.label}
              </Text>
            </Box>
          ))}
        </SimpleGrid>
        <style>{`
          @media (max-width: 768px) {
            .trust-bar-item-2 {
              border-left: none !important;
              padding-left: 0 !important;
            }
          }
        `}</style>
      </Container>
    </Box>
  )
}

// ─── SECTION: Find Your Starting Point (Calm, User-Driven Selector) ──────────

function ManuscriptSituationSection({ active }: { active: Record<string, string> }) {
  const [selectedId, setSelectedId] = useState(homeNeeds[0].id)
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(homeNeeds[0].id)
  const [animateKey, setAnimateKey] = useState(0)
  const selectedNeed = homeNeeds.find((n) => n.id === selectedId) ?? homeNeeds[0]

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id)
    setMobileOpenId((prev) => (prev === id ? null : id))
    setAnimateKey((prev) => prev + 1)
  }, [])

  const renderMatchedCards = (need: (typeof homeNeeds)[number], compact = false) => (
    <Stack gap={rem(compact ? 14 : 18)}>
      {need.serviceIds.map((sid) => {
        const svc = homeServices[sid]
        if (!svc) return null
        const isRecommended = sid === need.recommended
        return (
          <Box
            key={sid}
            p={compact ? rem(18) : { base: rem(24), md: rem(32) }}
            bg={active.background}
            style={{
              border: `1px solid ${isRecommended ? active.accent : `${active.primary}18`}`,
              boxShadow: isRecommended ? `0 8px 32px ${active.accent}14` : 'none',
            }}
          >
            <Stack gap={compact ? 'sm' : 'md'}>
              <Group justify="space-between" align="flex-start" wrap="wrap" gap="xs">
                <Title
                  order={3}
                  style={{
                    fontSize: compact ? rem(18) : 'clamp(1.25rem, 2vw, 1.45rem)',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                    color: active.primary,
                    flex: '1 1 200px',
                    lineHeight: 1.25,
                  }}
                >
                  {svc.title}
                </Title>
                <Text
                  size="xs"
                  fw={700}
                  c={active.accent}
                  style={{
                    border: `1px solid ${active.accent}`,
                    padding: `${rem(3)} ${rem(8)}`,
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                    fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  }}
                >
                  {svc.badge}
                </Text>
              </Group>
              <Text size="sm" c="dimmed" lh={1.7}>
                {svc.desc}
              </Text>
              <Group gap="md" mt={rem(4)} align="center" wrap="wrap">
                <Link href={svc.link} style={{ textDecoration: 'none', display: 'inline-block' }}>
                  <Button
                    variant="filled"
                    radius={0}
                    size="sm"
                    style={{
                      backgroundColor: isRecommended ? active.accent : active.primary,
                      color: '#ffffff',
                      fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      height: rem(42),
                      paddingLeft: rem(20),
                      paddingRight: rem(20),
                    }}
                    rightSection={<IconArrowRight size={16} />}
                  >
                    {svc.cta}
                  </Button>
                </Link>
                <Link href={svc.detailsLink} style={{ textDecoration: 'none' }}>
                  <Text
                    size="xs"
                    fw={600}
                    c={active.primary}
                    style={{ fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
                  >
                    See details &rarr;
                  </Text>
                </Link>
              </Group>
            </Stack>
          </Box>
        )
      })}
    </Stack>
  )

  return (
    <Box
      id="starting-point"
      component="section"
      py={SECTION_SPACING}
      bg={active.surface}
      style={{
        borderTop: `1px solid ${active.primary}12`,
        borderBottom: `1px solid ${active.primary}12`,
      }}
    >
      <Container size={1340} px={{ base: 'md', sm: 'xl' }}>
        <Stack gap={rem(44)}>
          <Box style={{ maxWidth: 840 }}>
            <Text
              size="xs"
              fw={700}
              c={active.accent}
              style={{
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
              }}
            >
              Find Your Starting Point
            </Text>
            <Title
              order={2}
              mt="xs"
              style={{
                fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                color: active.primary,
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Where is your project right now?
            </Title>
            <Text size="md" mt="md" c="dimmed" lh={1.75} style={{ maxWidth: '68ch' }}>
              Select the situation closest to what&rsquo;s on your desk today and see the exact lane built to move it cleanly to submission.
            </Text>
          </Box>

          <Box
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 1.15fr',
              gap: rem(28),
              alignItems: 'start',
            }}
            className="home-need-grid"
          >
            {/* Left Column (Desktop List) / Inline Accordion (Mobile) */}
            <Box style={{ border: `1px solid ${active.primary}14`, backgroundColor: active.background }}>
              {homeNeeds.map((need, i) => {
                const isActive = need.id === selectedId
                const isMobileOpen = need.id === mobileOpenId
                return (
                  <Box
                    key={need.id}
                    style={{
                      borderBottom: i < homeNeeds.length - 1 ? `1px solid ${active.primary}10` : undefined,
                    }}
                  >
                    <UnstyledButton
                      onClick={() => handleSelect(need.id)}
                      aria-expanded={isMobileOpen}
                      style={{ width: '100%', display: 'block' }}
                    >
                      <Box
                        px={{ base: rem(16), md: rem(24) }}
                        py={{ base: rem(14), md: rem(18) }}
                        className={`need-row-trigger ${isActive ? 'is-desktop-active' : ''} ${isMobileOpen ? 'is-mobile-open' : ''}`}
                        style={{
                          transition: 'all 0.2s ease',
                          cursor: 'pointer',
                        }}
                      >
                        <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
                          <Stack gap={rem(2)}>
                            <Text
                              fw={isActive ? 700 : 500}
                              size="sm"
                              lh={1.4}
                              style={{
                                color: isActive ? active.primary : `${active.primary}cc`,
                                fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                              }}
                            >
                              {need.label}
                            </Text>
                            <Text size="xs" c="dimmed" lh={1.4}>
                              {need.subLabel}
                            </Text>
                          </Stack>
                          <IconChevronRight
                            size={16}
                            className={`need-row-chevron ${isActive ? 'is-desktop-active' : ''} ${isMobileOpen ? 'is-mobile-open' : ''}`}
                            style={{
                              flexShrink: 0,
                              transition: 'color 0.15s ease, transform 0.2s ease',
                            }}
                          />
                        </Group>
                      </Box>
                    </UnstyledButton>

                    {/* Mobile-only inline accordion drawer */}
                    {isMobileOpen && (
                      <Box
                        className="home-need-mobile-panel"
                        px={rem(14)}
                        pb={rem(16)}
                        pt={rem(6)}
                        bg={active.surface}
                        style={{
                          borderLeft: `3px solid ${active.accent}`,
                          animation: 'fadeSlideIn 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                        }}
                      >
                        {renderMatchedCards(need, true)}
                      </Box>
                    )}
                  </Box>
                )
              })}
            </Box>

            {/* Right Column: Matched Track Card(s) — Desktop Only */}
            <Box
              key={animateKey}
              className="home-need-desktop-panel"
              style={{
                animation: 'fadeSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {renderMatchedCards(selectedNeed, false)}
            </Box>
          </Box>
        </Stack>
      </Container>

      <style>{`
        @keyframes fadeSlideIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .home-need-mobile-panel {
          display: none;
        }
        .home-need-desktop-panel {
          display: block;
        }
        .need-row-trigger {
          background-color: transparent;
          border-left: 3px solid transparent;
        }
        .need-row-trigger.is-desktop-active {
          background-color: ${active.surface};
          border-left: 3px solid ${active.accent};
        }
        .need-row-chevron {
          color: ${active.primary}40;
        }
        .need-row-chevron.is-desktop-active {
          color: ${active.accent};
          transform: translateX(2px);
        }
        @media (max-width: 820px) {
          .home-need-grid {
            grid-template-columns: 1fr !important;
            gap: 0 !important;
          }
          .home-need-desktop-panel {
            display: none !important;
          }
          .home-need-mobile-panel {
            display: block !important;
          }
          .need-row-trigger.is-desktop-active:not(.is-mobile-open) {
            background-color: transparent;
            border-left-color: transparent;
          }
          .need-row-trigger.is-mobile-open {
            background-color: ${active.surface};
            border-left: 3px solid ${active.accent};
          }
          .need-row-chevron.is-desktop-active:not(.is-mobile-open) {
            color: ${active.primary}40;
            transform: none;
          }
          .need-row-chevron.is-mobile-open {
            color: ${active.accent};
            transform: rotate(90deg);
          }
        }
      `}</style>
    </Box>
  )
}

// ─── SECTION: Honest Editorial Standards & Direct Partnership ────────────────

function EditorialStandardsSection({ active }: { active: Record<string, string> }) {
  const commitments = [
    {
      icon: IconEdit,
      title: 'Your Voice, Unmistakably Yours',
      desc: 'Every structural cut and line edit is tracked and explained. We sharpen clarity and flow while preserving your intellectual ownership and scholarly voice.',
    },
    {
      icon: IconShieldCheck,
      title: 'COPE-Aligned, Zero Ghostwriting',
      desc: 'Strict academic ethics with full author ownership. Every recommendation sharpens logic, rhetoric, and formatting while the research remains yours.',
    },
    {
      icon: IconLock,
      title: 'Strict NDA & Confidentiality',
      desc: 'Unpublished manuscripts, datasets, and book proposals stay strictly private under NDA and are never shared or fed into AI training tools.',
    },
    {
      icon: IconFileInvoice,
      title: 'Built for Real Academic Timelines',
      desc: 'Predictable milestone check-ins, clear communication, and institutional-ready invoices (including W-9 documentation for startup and grant budgets).',
    },
  ]

  return (
    <Box
      component="section"
      py={{ base: rem(60), md: SECTION_SPACING }}
      bg={active.surface}
      style={{
        borderTop: `1px solid ${active.primary}10`,
        borderBottom: `1px solid ${active.primary}10`,
      }}
    >
      <Container size={1340} px={{ base: 'md', sm: 'xl' }}>
        <Stack gap="xl">
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing={{ base: rem(24), md: rem(60) }} style={{ alignItems: 'flex-start' }}>
            <Stack gap="sm">
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                }}
              >
                THE SCHOLARCRAFTED STANDARD
              </Text>
              <Title
                order={2}
                style={{
                  fontSize: 'clamp(1.85rem, 3.8vw, 2.5rem)',
                  color: active.primary,
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: '-0.02em',
                }}
              >
                Direct editorial partnership — without agency friction.
              </Title>
            </Stack>

            <Stack gap="md">
              <Text size="md" c="dimmed" lh={1.75}>
                You shouldn&rsquo;t have to hand years of research to an anonymous proofreading queue. ScholarCrafted is a focused editorial and production studio built to lift the structural and formatting weight off your desk so you can publish with confidence.
              </Text>

              <Group gap="sm" wrap="wrap" className="standards-cta-group">
                <a
                  href="https://calendly.com/misedajoseph-30-minutes-call/discovery-session"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none' }}
                  className="standards-cta-link"
                >
                  <Button
                    size="md"
                    radius={0}
                    rightSection={<IconArrowRight size={16} />}
                    style={{
                      backgroundColor: active.accent,
                      color: '#fff',
                      border: 'none',
                      fontWeight: 600,
                      fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                      letterSpacing: '0.03em',
                      paddingLeft: rem(24),
                      paddingRight: rem(24),
                      height: rem(48),
                    }}
                  >
                    Book a 30-Min Intro
                  </Button>
                </a>
                <Link href="/publication-ethics" style={{ textDecoration: 'none' }} className="standards-cta-link">
                  <Button
                    size="md"
                    radius={0}
                    variant="outline"
                    leftSection={<IconShieldCheck size={16} />}
                    style={{
                      borderColor: active.primary,
                      color: active.primary,
                      backgroundColor: 'transparent',
                      fontWeight: 600,
                      fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                      letterSpacing: '0.03em',
                      paddingLeft: rem(22),
                      paddingRight: rem(22),
                      height: rem(48),
                    }}
                  >
                    Ethics &amp; NDA Standards
                  </Button>
                </Link>
              </Group>
              <style>{`
                @media (max-width: 520px) {
                  .standards-cta-link,
                  .standards-cta-link > button {
                    width: 100% !important;
                  }
                }
              `}</style>
            </Stack>
          </SimpleGrid>

          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing={rem(18)}>
            {commitments.map((item, i) => {
              const IconComp = item.icon
              return (
                <Box
                  key={i}
                  p={{ base: rem(20), sm: rem(24) }}
                  bg={active.background}
                  style={{
                    border: `1px solid ${active.primary}12`,
                    borderTop: `3px solid ${i === 0 ? active.accent : `${active.primary}20`}`,
                  }}
                >
                  <Stack gap="sm">
                    <IconComp size={20} color={active.accent} />
                    <Text
                      fw={700}
                      size="sm"
                      c={active.primary}
                      style={{
                        lineHeight: 1.3,
                        fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                      }}
                    >
                      {item.title}
                    </Text>
                    <Text size="xs" c="dimmed" lh={1.6}>
                      {item.desc}
                    </Text>
                  </Stack>
                </Box>
              )
            })}
          </SimpleGrid>
        </Stack>
      </Container>
    </Box>
  )
}

export default function ScholarCraftedLanding() {
  const theme = useMantineTheme()
  const active = theme.other

  return (
    <Box bg={active.background} style={{ minHeight: '100vh', color: active.primary }}>
      <Navbar />

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .home-accordion-item[data-active] {
              border-color: ${active.primary} !important;
            }

            .home-accordion-control:hover {
              background-color: transparent !important;
            }

            /* Hero overlays: mobile = flat dark, desktop = directional */
            .hero-overlay-mobile { display: block; }
            .hero-overlay-desktop { display: none; }

            /* Hero buttons: side-by-side */
            .hero-btn-group { display: flex; flex-wrap: wrap; gap: ${rem(12)}; }
            .hero-btn-link { display: inline-block; }
            .hero-btn-link > button { width: auto !important; }

            @media (max-width: 480px) {
              .hero-btn-link { display: block; width: 100%; }
              .hero-btn-link > button { width: 100% !important; }
            }

            @media (min-width: 640px) {
              .hero-overlay-mobile { display: none; }
              .hero-overlay-desktop { display: block; }
            }
          `,
        }}
      />

      {/* ═════════════════════════════════════════════════════════════════
          HERO — Calm, sun-facing editorial relief & unmistakable scope
       ═════════════════════════════════════════════════════════════════ */}
      <Box
        component="section"
        style={{
          position: 'relative',
          minHeight: 'clamp(480px, 82vh, 760px)',
          display: 'flex',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        <Box
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 25%',
            zIndex: 0,
          }}
        />
        <Box style={{ position: 'absolute', inset: 0, background: 'rgba(10,10,10,0.88)', zIndex: 1 }} className="hero-overlay-mobile" />
        <Box
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, rgba(10,10,10,0.97) 0%, rgba(10,10,10,0.90) 46%, rgba(10,10,10,0.68) 76%, rgba(10,10,10,0.32) 100%)',
            zIndex: 2,
          }}
          className="hero-overlay-desktop"
        />
        <Box style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: rem(100), background: 'linear-gradient(to top, rgba(10,10,10,0.6), transparent)', zIndex: 1 }} />

        <Box style={{ position: 'relative', zIndex: 3, width: '100%', paddingTop: 'clamp(88px, 14vw, 136px)', paddingBottom: 'clamp(48px, 8vw, 96px)' }}>
          <Container size={1200} px={{ base: 'md', sm: 'xl' }}>
            <Box style={{ maxWidth: rem(640) }}>
              <Stack gap="lg" align="flex-start">
                <Text
                  size="xs"
                  fw={700}
                  style={{
                    color: active.accent,
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  }}
                >
                  JOURNALS &middot; BOOKS &amp; HANDBOOKS &middot; GRANTS
                </Text>

                <Title
                  order={1}
                  style={{
                    fontSize: 'clamp(2.2rem, 4.8vw, 3.05rem)',
                    lineHeight: 1.08,
                    letterSpacing: '-0.025em',
                    color: '#ffffff',
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 700,
                  }}
                >
                  Your research deserves<br />a clear path to print.
                </Title>

                <p style={{ margin: 0, fontSize: 'clamp(0.95rem, 1.8vw, 1.1rem)', lineHeight: 1.7, color: 'rgba(255,255,255,0.84)', maxWidth: '56ch' }}>
                  Editorial and production support for journal articles, R&amp;R revisions, academic books, edited handbooks, and research grants — keeping your argument and voice unmistakably yours.
                </p>

                <Group gap={rem(12)} className="hero-btn-group">
                  <Link href="/order" style={{ textDecoration: 'none' }} className="hero-btn-link">
                    <Button
                      size="lg"
                      radius={0}
                      rightSection={<IconArrowRight size={18} />}
                      style={{
                        backgroundColor: active.accent,
                        color: '#fff',
                        height: rem(50),
                        paddingLeft: rem(24),
                        paddingRight: rem(24),
                        border: 'none',
                        fontWeight: 700,
                        fontSize: rem(14),
                        fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      Start a Project
                    </Button>
                  </Link>
                  <a
                    href="https://calendly.com/misedajoseph-30-minutes-call/discovery-session"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none' }}
                    className="hero-btn-link"
                  >
                    <Button
                      size="lg"
                      radius={0}
                      style={{
                        borderColor: 'rgba(255,255,255,0.42)',
                        borderWidth: 1,
                        borderStyle: 'solid',
                        color: '#ffffff',
                        background: 'rgba(255,255,255,0.08)',
                        height: rem(50),
                        paddingLeft: rem(24),
                        paddingRight: rem(24),
                        fontSize: rem(14),
                        fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                        letterSpacing: '0.04em',
                        fontWeight: 600,
                      }}
                    >
                      Schedule an Intro Session
                    </Button>
                  </a>
                </Group>
              </Stack>
            </Box>
          </Container>
        </Box>
      </Box>

      {/* ── Honest Standards Bar ── */}
      <AcademicStandardsBar active={active} />

      {/* ── Interactive Section: Find Your Starting Point (6 Calm Situations) ── */}
      <ManuscriptSituationSection active={active} />

      {/* ── Three Clear Publication Lanes (Journals, Books, Grants) ── */}
      <ThreeOutcomeTracksSection active={active} />

      {/* ── Consultative Scoping Banner ── */}
      <FacultyScopingBanner active={active} />

      {/* ── Universal 4-Stage Editorial Process ── */}
      <HowWeWorkSection active={active} />

      {/* ── Honest Editorial Standards & Direct Partnership ── */}
      <EditorialStandardsSection active={active} />

      {/* ── Frequently Asked Questions ── */}
      <Box component="section" className="academic-watermark" py={{ base: rem(60), md: SECTION_SPACING }} bg={active.background}>
        <Container size={850} px={{ base: 'md', sm: 'xl' }}>
          <Stack gap="xl">
            <Box style={{ textAlign: 'center' }}>
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{ letterSpacing: '0.15em', textTransform: 'uppercase' }}
              >
                Frequently Asked Questions
              </Text>
              <Title
                order={2}
                mt="xs"
                style={{
                  fontSize: 'clamp(1.85rem, 3.5vw, 2.6rem)',
                  color: active.primary,
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                Questions Scholars Actually Ask
              </Title>
              <Text size="md" c="dimmed" mt="md" lh={1.7} style={{ maxWidth: 640, margin: '0 auto' }}>
                Clear answers on academic ethics, confidentiality, turnaround schedules, and institutional invoicing.
              </Text>
            </Box>

            <Accordion>
              {homeFaqs.map((faq, i) => (
                <Accordion.Item key={i} value={`faq-${i}`}>
                  <Accordion.Control>{faq.q}</Accordion.Control>
                  <Accordion.Panel>
                    <Text size="md" lh={1.7} c="dimmed">
                      {faq.a}
                    </Text>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion>
          </Stack>
        </Container>
      </Box>

      <Footer />
    </Box>
  )
}
