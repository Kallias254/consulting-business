'use client'

import React from 'react'
import {
  Container,
  Title,
  Text,
  Box,
  Stack,
  Button,
  rem,
  Group,
  useMantineTheme,
} from '@mantine/core'
import Link from 'next/link'
import { IconCheck, IconArrowRight, IconCalendarEvent } from '@tabler/icons-react'
import { SECTION_SPACING } from '@/layout'

export const CALENDLY_URL =
  'https://calendly.com/misedajoseph-30-minutes-call/discovery-session'

interface ServiceScopingCardProps {
  eyebrow?: string
  title: string
  description: string
  checklist: string[]
  ctaTitle?: string
  ctaDescription: string
  primaryCtaLabel: string
  primaryCtaHref: string
  imageSrc: string
  imageAlt: string
  imageCaption?: string
}

export function ServiceScopingCard({
  eyebrow = '24-HOUR SCOPING',
  title,
  description,
  checklist,
  ctaTitle = 'Ready to move forward?',
  ctaDescription,
  primaryCtaLabel,
  primaryCtaHref,
  imageSrc,
  imageAlt,
  imageCaption,
}: ServiceScopingCardProps) {
  const theme = useMantineTheme()
  const active = theme.other

  return (
    <Box
      component="section"
      py={SECTION_SPACING}
      bg={active.background}
      style={{ borderTop: `1px solid ${active.primary}12` }}
    >
      <Container size={1240} px={{ base: 'md', sm: 'xl' }}>
        <Box
          className="sc-scoping-split"
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.95fr)',
            border: `1px solid ${active.primary}18`,
            backgroundColor: active.surface,
            minHeight: rem(460),
            overflow: 'hidden',
            boxShadow: '0 12px 36px rgba(0, 0, 0, 0.05)',
          }}
        >
          {/* Left: Structured scope details */}
          <Stack
            justify="center"
            gap="lg"
            p={{ base: rem(28), sm: rem(40), md: rem(52) }}
          >
            <Stack gap="sm">
              <Text
                size="xs"
                fw={700}
                c={active.accent}
                style={{
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                }}
              >
                {eyebrow}
              </Text>
              <Title
                order={2}
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.65rem, 2.6vw, 2rem)',
                  color: active.primary,
                  fontWeight: 600,
                  lineHeight: 1.2,
                  letterSpacing: '-0.015em',
                }}
              >
                {title}
              </Title>
              <Text size="sm" c="dimmed" lh={1.75} style={{ maxWidth: '54ch' }}>
                {description}
              </Text>
            </Stack>

            <Stack gap={rem(11)} pt={rem(4)}>
              {checklist.map((item, idx) => (
                <Group key={idx} gap="sm" align="flex-start" wrap="nowrap">
                  <IconCheck
                    size={16}
                    color={active.accent}
                    style={{ flexShrink: 0, marginTop: rem(3) }}
                  />
                  <Text size="xs" c={active.primary} lh={1.6} style={{ fontSize: rem(13.5) }}>
                    {item}
                  </Text>
                </Group>
              ))}
            </Stack>
          </Stack>

          {/* Right: Full-bleed editorial image backdrop + high-contrast CTA */}
          <Box
            className="sc-scoping-media"
            role="region"
            aria-label={imageAlt}
            style={{
              position: 'relative',
              minHeight: rem(380),
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              overflow: 'hidden',
              backgroundColor: '#0e1116',
            }}
          >
            {/* Background editorial photograph */}
            <Box
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${imageSrc})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                transform: 'scale(1.02)',
                zIndex: 0,
              }}
            />
            {/* Editorial dark scrim matching homepage hero */}
            <Box
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(10,12,16,0.48) 0%, rgba(10,12,16,0.82) 50%, rgba(10,12,16,0.96) 100%)',
                zIndex: 1,
              }}
            />

            {/* Top subtle editorial tag */}
            {imageCaption && (
              <Box
                style={{
                  position: 'relative',
                  zIndex: 2,
                  padding: `${rem(28)} ${rem(36)} 0`,
                  marginBottom: 'auto',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: rem(11),
                    fontWeight: 700,
                    color: 'rgba(255,255,255,0.86)',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                  }}
                >
                  {imageCaption}
                </p>
              </Box>
            )}

            {/* Foreground CTA content */}
            <Stack
              gap="md"
              p={{ base: rem(28), sm: rem(36), md: rem(44) }}
              style={{ position: 'relative', zIndex: 2 }}
            >
              <Title
                order={3}
                c="#ffffff"
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.5rem, 2.4vw, 1.85rem)',
                  fontWeight: 600,
                  color: '#ffffff',
                  lineHeight: 1.2,
                }}
              >
                {ctaTitle}
              </Title>
              <p
                style={{
                  margin: 0,
                  fontSize: rem(14.5),
                  lineHeight: 1.7,
                  color: 'rgba(255,255,255,0.92)',
                  maxWidth: '42ch',
                }}
              >
                {ctaDescription}
              </p>

              <Stack gap="sm" mt={rem(6)}>
                <Link href={primaryCtaHref} style={{ textDecoration: 'none', width: '100%' }}>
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
                    {primaryCtaLabel}
                  </Button>
                </Link>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: 'none', width: '100%' }}
                >
                  <Button
                    fullWidth
                    size="md"
                    radius={0}
                    variant="outline"
                    leftSection={<IconCalendarEvent size={16} />}
                    style={{
                      borderColor: 'rgba(255,255,255,0.44)',
                      color: '#ffffff',
                      backgroundColor: 'rgba(255,255,255,0.08)',
                      fontWeight: 600,
                      height: rem(48),
                      fontFamily: 'var(--font-heading-sans), var(--font-sans)',
                      letterSpacing: '0.04em',
                    }}
                  >
                    Schedule Intro Session
                  </Button>
                </a>
              </Stack>
            </Stack>
          </Box>
        </Box>
      </Container>

      <style>{`
        @media (max-width: 62em) {
          .sc-scoping-split {
            grid-template-columns: 1fr !important;
            min-height: auto !important;
          }
          .sc-scoping-media {
            min-height: 360px !important;
          }
        }
      `}</style>
    </Box>
  )
}
