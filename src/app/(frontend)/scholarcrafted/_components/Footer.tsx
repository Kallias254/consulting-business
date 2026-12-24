'use client'

import React from 'react'
import {
  Container,
  SimpleGrid,
  Stack,
  Text,
  Group,
  Divider,
  rem,
  Box,
  useMantineTheme,
} from '@mantine/core'
import Link from 'next/link'
import {
  IconMail,
} from '@tabler/icons-react'
import { Logo } from './Logo'

export function Footer({ bg }: { bg?: string }) {
  const theme = useMantineTheme()
  const active = theme.other

  return (
    <Box
      component="footer"
      pt={rem(100)}
      pb={rem(40)}
      bg={active.primary}
      c="white"
      style={{
        borderTop: `3px solid ${active.accent}`,
        position: 'relative'
      }}
      className="scholarcrafted-footer academic-watermark dark-scholar-section"
    >
      <Container size={1340} style={{ position: 'relative', zIndex: 1 }}>
        <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing={{ base: rem(40), md: rem(48) }} mb={rem(70)}>
          {/* Column 1: Brand, Inquiries & Faculty Bio */}
          <Stack gap="lg">
            <Link href="/" style={{ textDecoration: 'none', color: 'inherit', display: 'inline-block' }}>
              <Logo height={38} boxColor={active.accent} textColor="#ffffff" />
            </Link>
            <Text
              size="sm"
              lh={1.7}
              c="rgba(255,255,255,0.75)"
            >
              A human-led academic editorial &amp; production studio. We handle developmental editing, formatting, citation verification, and publisher preparation that turns a finished draft into a published work.
            </Text>

            {/* Direct Contact */}
            <Group gap="md" align="center">
              <a
                href="mailto:joseph@scholarcrafted.com"
                className="social-icon-link"
                style={{ display: 'inline-flex', alignItems: 'center', gap: rem(6), textDecoration: 'none' }}
              >
                <IconMail size={18} />
                <Text size="sm" c="rgba(255,255,255,0.72)" style={{ transition: 'color 0.2s ease' }}>
                  joseph@scholarcrafted.com
                </Text>
              </a>
            </Group>
          </Stack>

          {/* Column 2: Core Services */}
          <Stack gap="lg">
            <Text
              size="xs"
              c="white"
              style={{ letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
            >
              Services
            </Text>
            <Stack gap={rem(10)}>
              <Link href="/services/thesis-to-journal" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Journal Articles &amp; Chapter Alignment
                </Text>
              </Link>
              <Link href="/services/monograph-architecture" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Books, Proposals &amp; Edited Handbooks
                </Text>
              </Link>
              <Link href="/order?type=rnr" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Revise &amp; Resubmit (R&amp;R) Response Matrices
                </Text>
              </Link>
              <Link href="/order?type=latex" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  LaTeX &amp; Typst Document Engineering
                </Text>
              </Link>
              <Link href="/services/grant-fellowship-production" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Grant &amp; Fellowship Production
                </Text>
              </Link>
            </Stack>
          </Stack>

          {/* Column 3: Pathways & Access */}
          <Stack gap="lg">
            <Text
              size="xs"
              c="white"
              style={{ letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
            >
              Pathways &amp; Access
            </Text>
            <Stack gap={rem(10)}>
              <Link href="/order" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link" style={{ color: `${active.accent} !important`, fontWeight: 600 }}>
                  Start a Project Scope &rarr;
                </Text>
              </Link>
              <Link href="/order?track=a" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Journal Article &amp; R&amp;R Scoping
                </Text>
              </Link>
              <Link href="/order?track=b" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Book &amp; Handbook Proposal Scoping
                </Text>
              </Link>
              <Link href="/order?type=grant" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Grant &amp; Fellowship Scoping
                </Text>
              </Link>
              <a
                href="https://calendly.com/misedajoseph-30-minutes-call/discovery-session"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <Text size="sm" className="footer-link">
                  Schedule an Intro Session
                </Text>
              </a>
            </Stack>
          </Stack>

          {/* Column 4: The Institution & Advisory */}
          <Stack gap="lg">
            <Text
              size="xs"
              c="white"
              style={{ letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700, fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}
            >
              Institution &amp; Ethics
            </Text>
            <Stack gap={rem(10)}>
              <Link href="/about" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  About ScholarCrafted
                </Text>
              </Link>
              <Link href="/publication-ethics" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Publication Ethics &amp; COPE Standards
                </Text>
              </Link>
              <Link href="/confidentiality" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Strict NDA &amp; Manuscript Security
                </Text>
              </Link>
              <Link href="/faq" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Frequently Asked Questions
                </Text>
              </Link>
              <Link href="/terms" style={{ textDecoration: 'none', color: 'inherit' }}>
                <Text size="sm" className="footer-link">
                  Terms &amp; Milestone Policies
                </Text>
              </Link>
            </Stack>
          </Stack>
        </SimpleGrid>

        {/* Working Hours */}
        <Box mb="xl" py={rem(16)} px={rem(24)} style={{ border: '1px solid rgba(255,255,255,0.1)' }}>
          <Group justify="space-between" align="center" wrap="wrap" gap="md">
            <Text size="xs" fw={700} c="white" style={{ letterSpacing: '0.1em', textTransform: 'uppercase', fontFamily: 'var(--font-heading-sans), var(--font-sans)' }}>
              Available Hours
            </Text>
            <Text size="xs" c="rgba(255,255,255,0.7)">
              Monday – Friday, 9:00 AM – 6:00 PM EST
            </Text>
          </Group>
        </Box>

        <Divider mb="xl" color="rgba(255,255,255,0.1)" />

        <Group justify="space-between" align="center" wrap="wrap" gap="md">
          <Group gap="md">
            <Text size="xs" c="rgba(255,255,255,0.5)">
              &copy; 2026 ScholarCrafted Academic Consultancy. All rights reserved.
            </Text>
          </Group>
          <Group gap="md" wrap="wrap">
            <Link href="/privacy" style={{ textDecoration: 'none' }}>
              <Text
                size="xs"
                c="rgba(255,255,255,0.6)"
                style={{ cursor: 'pointer' }}
                className="footer-link"
              >
                Privacy & Ethics
              </Text>
            </Link>
            <Link href="/terms" style={{ textDecoration: 'none' }}>
              <Text
                size="xs"
                c="rgba(255,255,255,0.6)"
                style={{ cursor: 'pointer' }}
                className="footer-link"
              >
                Terms & Conditions
              </Text>
            </Link>
            <Link href="/publication-ethics" style={{ textDecoration: 'none' }}>
              <Text
                size="xs"
                c="rgba(255,255,255,0.6)"
                style={{ cursor: 'pointer' }}
                className="footer-link"
              >
                Publication Ethics
              </Text>
            </Link>
            <Link href="/confidentiality" style={{ textDecoration: 'none' }}>
              <Text
                size="xs"
                c="rgba(255,255,255,0.6)"
                style={{ cursor: 'pointer' }}
                className="footer-link"
              >
                Strictly Confidential
              </Text>
            </Link>
          </Group>
        </Group>
      </Container>

      <style jsx global>{`
        .footer-link {
          color: rgba(255,255,255,0.6) !important;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          text-decoration: none !important;
          display: inline-block;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 1px;
          bottom: 0px;
          left: 0;
          background-color: #fff;
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .footer-link:hover {
          color: #ffffff !important;
        }
        .footer-link:hover::after {
          width: 100%;
        }

        .social-icon-link {
          color: rgba(255,255,255,0.55) !important;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        .social-icon-link:hover {
          color: #ffffff !important;
          transform: translateY(-2px);
        }
      `}</style>
    </Box>
  )
}
