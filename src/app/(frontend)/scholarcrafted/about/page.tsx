'use client'

import React from 'react'
import {
  Container,
  Title,
  Text,
  Box,
  SimpleGrid,
  Stack,
  Divider,
  rem,
  Group,
  Button,
  useMantineTheme,
  Center,
} from '@mantine/core'
import { Navbar } from '../_components/Navbar'
import { Footer } from '../_components/Footer'
import { EditorialCard, EditorialReveal, ReadingProgressBar } from '../_components/EditorialPrimitives'
import Link from 'next/link'
import { IconCheck, IconX, IconArrowRight } from '@tabler/icons-react'
import { SECTION_SPACING } from '@/layout'

const leadershipCards = [
  {
    eyebrow: 'FOUNDER & DIRECT PARTNER',
    name: 'Joseph Miseda',
    role: 'Editorial & Publication Operations',
    focus: 'Structural Architecture · Multi-Author Volumes · LaTeX & Publisher Compliance',
    bio: 'Directs manuscript production workflows from rough concept and early drafts to contract-ready book proposals, peer-reviewed journal submissions, and press-compliant volumes. Specializes in structural clarity, multi-author handbook coordination, citation verification, and back-of-book indexing.',
  },
  {
    eyebrow: 'HOW WE OPERATE',
    name: 'Direct, Boutique Editorial Partnership',
    role: '100% Human Review · Zero Anonymous Ticket Queues',
    focus: 'Journal Articles & R&Rs · Books & Handbooks · Grants & Fellowships',
    bio: 'You work directly with a dedicated editorial partner rather than getting passed through anonymous proofreading queues or automated rewriters. Every edit arrives transparently in Track Changes, calibrated to the standards of your target journal, university press, or funding agency.',
  },
]

const standards = [
  {
    title: 'COPE Publication Ethics',
    desc: 'Every engagement follows Committee on Publication Ethics guidelines — zero ghostwriting, full authorship integrity.',
  },
  {
    title: 'University Press Alignment',
    desc: 'Prospectuses, formatting, and production built to Routledge, Cognella, Oxford, and Cambridge specifications.',
  },
  {
    title: 'Multi-Author Handbooks',
    desc: 'End-to-end coordination across 15–25+ contributors, keeping voice, citations, and deadlines unified.',
  },
  {
    title: 'Back-of-Book Indexing',
    desc: 'Press-grade subject and name indexing in Cindex and SKY Index, plus final galley proof inspection.',
  },
  {
    title: 'Enforceable NDA Security',
    desc: 'Unpublished research, archival data, and grant concepts remain protected under strict non-disclosure.',
  },
  {
    title: 'Grant & Startup Invoicing',
    desc: 'Itemized institutional invoices and W-9 documentation ready for faculty startup and grant budgets.',
  },
]

export default function AboutPage() {
  const theme = useMantineTheme()
  const active = theme.other

  return (
    <Box bg={active.background} style={{ minHeight: '100vh', color: active.primary }}>
      <ReadingProgressBar />
      <Navbar />

      {/* Hero: Philosophy */}
      <Box component="section" pt={{ base: rem(100), md: rem(132) }} pb={{ base: rem(56), md: rem(80) }} bg={active.background}>
        <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
          <Box style={{ maxWidth: 820 }}>
            <Text
              size="xs"
              fw={700}
              style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
              c={active.accent}
            >
              ABOUT SCHOLARCRAFTED
            </Text>
            <Title
              order={1}
              mt="sm"
              style={{
                fontSize: 'clamp(2.2rem, 4.8vw, 3.6rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
                color: active.primary,
                fontFamily: 'var(--font-serif)',
                fontWeight: 700,
              }}
            >
              Human-led scholarly production. Built for the finish line.
            </Title>
            <Text size="lg" mt="xl" c="dimmed" lh={1.75} style={{ maxWidth: '62ch' }}>
              Automated tools can tidy a sentence, but they cannot structure a university press prospectus, guide twenty handbook contributors to a deadline, or organize a clear response to tough peer review. ScholarCrafted exists to lift the structural and production weight off your desk so your scholarship reaches print with your voice intact.
            </Text>
          </Box>
        </Container>
      </Box>

      {/* Studio & Direct Partnership (Clean Typography, Zero Stock Images) */}
      <Box
        component="section"
        py={SECTION_SPACING}
        bg={active.surface}
        style={{ borderTop: `1px solid ${active.primary}10` }}
      >
        <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
          <Stack gap={rem(40)}>
            <Box style={{ maxWidth: 700 }}>
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
              >
                WHO YOU WORK WITH
              </Text>
              <Title order={2} mt="xs" style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', color: active.primary, fontWeight: 600 }}>
                Focused, personal editorial execution — built on direct trust.
              </Title>
            </Box>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing={rem(24)}>
              {leadershipCards.map((card, idx) => (
                <EditorialReveal key={card.name} delay={idx * 80}>
                  <EditorialCard
                    p={{ base: rem(28), md: rem(36) }}
                    bg={active.background}
                    featured={idx === 0}
                    style={{ height: '100%' }}
                  >
                    <Stack gap="md" style={{ height: '100%' }}>
                      <Box>
                        <Text
                          size="xs"
                          fw={700}
                          c={active.accent}
                          style={{ letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
                        >
                          {card.eyebrow}
                        </Text>
                        <Title order={3} mt={rem(6)} style={{ fontFamily: 'var(--font-serif)', fontSize: rem(22), fontWeight: 600, color: active.primary }}>
                          {card.name}
                        </Title>
                        <Text size="xs" fw={700} c={active.primary} mt={rem(4)} style={{ opacity: 0.78, letterSpacing: '0.04em' }}>
                          {card.role}
                        </Text>
                        <Text size="xs" c="dimmed" mt={rem(4)}>
                          {card.focus}
                        </Text>
                      </Box>

                      <Divider color={`${active.primary}10`} />

                      <Text size="sm" c="dimmed" lh={1.75}>
                        {card.bio}
                      </Text>
                    </Stack>
                  </EditorialCard>
                </EditorialReveal>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* The Production Journey */}
      <Box component="section" py={SECTION_SPACING} bg={active.background} style={{ borderTop: `1px solid ${active.primary}10` }}>
        <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
          <Stack gap={rem(48)}>
            <Box style={{ maxWidth: 700 }}>
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
              >
                HOW WE WORK
              </Text>
              <Title
                order={2}
                mt="xs"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', color: active.primary, fontFamily: 'var(--font-serif)', fontWeight: 600 }}
              >
                A clear, milestone-driven process from brief to submission.
              </Title>
            </Box>

            <SimpleGrid cols={{ base: 1, md: 3 }} spacing={rem(24)}>
              {[
                {
                  num: '01',
                  title: 'Diagnostic & Scoping (24h)',
                  desc: 'We review your draft, target press or journal guidelines, and timeline — then return a clear milestone roadmap within 24 hours.',
                },
                {
                  num: '02',
                  title: 'Editorial & Production Passes',
                  desc: 'Whether tightening a journal argument, shaping a press prospectus, or coordinating 20 handbook authors, every deliverable moves on a fixed schedule.',
                },
                {
                  num: '03',
                  title: 'Compliance & Revision Coverage',
                  desc: 'Files arrive submission-ready with transparent Track Changes — backed by 365 days of follow-up passes when reviewers or editors respond.',
                },
              ].map((step, i) => (
                <EditorialReveal key={step.num} delay={i * 70}>
                  <EditorialCard p={{ base: rem(28), md: rem(32) }} bg={active.surface} style={{ height: '100%' }}>
                    <Text size="xs" fw={700} c={active.accent} style={{ letterSpacing: '0.14em' }}>
                      {step.num}
                    </Text>
                    <Title order={3} mt={rem(8)} mb={rem(10)} style={{ fontFamily: 'var(--font-serif)', fontSize: rem(20), color: active.primary, fontWeight: 600 }}>
                      {step.title}
                    </Title>
                    <Text size="sm" c="dimmed" lh={1.7}>
                      {step.desc}
                    </Text>
                  </EditorialCard>
                </EditorialReveal>
              ))}
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* What we do / don't do */}
      <Box
        component="section"
        py={SECTION_SPACING}
        bg={active.surface}
        style={{ borderTop: `1px solid ${active.primary}10`, borderBottom: `1px solid ${active.primary}10` }}
      >
        <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
          <Stack gap={rem(40)}>
            <Box style={{ maxWidth: 700 }}>
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
              >
                PUBLICATION ETHICS
              </Text>
              <Title order={2} mt="xs" style={{ color: active.primary, fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.75rem, 3.2vw, 2.4rem)', fontWeight: 600 }}>
                Ethical boundaries that protect your career and reputation.
              </Title>
            </Box>

            <SimpleGrid cols={{ base: 1, md: 2 }} spacing={rem(24)}>
              <EditorialReveal delay={0}>
                <EditorialCard p={{ base: rem(28), md: rem(36) }} bg={active.background} style={{ height: '100%' }}>
                  <Group gap="sm" mb="md">
                    <IconCheck size={20} color={active.accent} stroke={2.5} />
                    <Title order={3} style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: rem(21), color: active.primary }}>
                      What we do
                    </Title>
                  </Group>
                  <Text size="sm" c="dimmed" lh={1.75}>
                    We provide developmental manuscript architecture, university press proposal structuring, multi-contributor handbook coordination, R&amp;R response matrices, citation verification, and press-compliant formatting — always transparent and aligned with university and publisher guidelines.
                  </Text>
                </EditorialCard>
              </EditorialReveal>

              <EditorialReveal delay={80}>
                <EditorialCard p={{ base: rem(28), md: rem(36) }} bg={active.background} style={{ height: '100%' }}>
                  <Group gap="sm" mb="md">
                    <IconX size={20} color={active.primary} stroke={2.5} />
                    <Title order={3} style={{ fontFamily: 'var(--font-serif)', fontWeight: 600, fontSize: rem(21), color: active.primary }}>
                      What we never do
                    </Title>
                  </Group>
                  <Text size="sm" c="dimmed" lh={1.75}>
                    We never ghostwrite original research, fabricate data, invent citations, or compromise authorship integrity. We operate strictly within COPE (Committee on Publication Ethics) standards so your scholarship remains 100% yours and defensible before any committee or press.
                  </Text>
                </EditorialCard>
              </EditorialReveal>
            </SimpleGrid>
          </Stack>
        </Container>
      </Box>

      {/* Institutional & Publisher Standards */}
      <Box component="section" py={SECTION_SPACING} bg={active.background}>
        <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
          <Stack gap="xl">
            <Box style={{ textAlign: 'center' }}>
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{ letterSpacing: '0.18em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
              >
                INSTITUTIONAL READINESS
              </Text>
              <Title
                order={2}
                mt="xs"
                style={{
                  fontSize: 'clamp(1.75rem, 3.2vw, 2.3rem)',
                  color: active.primary,
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 600,
                }}
              >
                Built for university presses, grants, and tenure clocks.
              </Title>
            </Box>

            <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing={rem(20)}>
              {standards.map((item, i) => (
                <EditorialReveal key={i} delay={i * 50}>
                  <EditorialCard p={{ base: rem(24), md: rem(28) }} bg={active.surface} style={{ height: '100%' }}>
                    <Text size="xs" fw={700} c={active.accent} style={{ letterSpacing: '0.14em' }}>
                      0{i + 1}
                    </Text>
                    <Text fw={700} size="sm" c={active.primary} mt={rem(8)} mb={rem(6)}>
                      {item.title}
                    </Text>
                    <Text size="xs" c="dimmed" lh={1.65}>
                      {item.desc}
                    </Text>
                  </EditorialCard>
                </EditorialReveal>
              ))}
            </SimpleGrid>

            <Center mt="sm">
              <Group gap="md" wrap="wrap">
                <Link href="/order" style={{ textDecoration: 'none' }}>
                  <Button
                    size="md"
                    radius={0}
                    rightSection={<IconArrowRight size={16} />}
                    style={{ backgroundColor: active.accent, color: '#ffffff', fontWeight: 700, height: rem(48), paddingLeft: rem(28), paddingRight: rem(28) }}
                  >
                    Start a Project
                  </Button>
                </Link>
                <Link href="/consultation" style={{ textDecoration: 'none' }}>
                  <Button
                    size="md"
                    variant="outline"
                    color={active.primary}
                    radius={0}
                    style={{ borderColor: `${active.primary}35`, color: active.primary, fontWeight: 600, height: rem(48) }}
                  >
                    Schedule an Intro Session
                  </Button>
                </Link>
              </Group>
            </Center>
          </Stack>
        </Container>
      </Box>

      <Footer />
    </Box>
  )
}
