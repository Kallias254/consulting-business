import { Resend } from 'resend'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const resendApiKey = process.env.RESEND_API_KEY
    if (!resendApiKey || resendApiKey.startsWith('your_resend')) {
      console.error('[submit-project] RESEND_API_KEY is not configured in environment variables')
      return NextResponse.json(
        { success: false, error: 'RESEND_API_KEY is not configured' },
        { status: 500 },
      )
    }

    const resend = new Resend(resendApiKey)
    const contentType = req.headers.get('content-type') || ''

    let salutation = ''
    let firstName = ''
    let lastName = ''
    let email = ''
    let institution = ''
    let documentType = ''
    let service = ''
    let tier = ''
    let wordCount = ''
    let deadline = ''
    let instructions = ''
    let intent = 'quote'
    let fileName = ''
    const attachments: Array<{ filename: string; content: Buffer }> = []

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData()
      salutation = (formData.get('salutation') as string) || ''
      firstName = (formData.get('firstName') as string) || ''
      lastName = (formData.get('lastName') as string) || ''
      email = (formData.get('email') as string) || ''
      institution = (formData.get('institution') as string) || ''
      documentType = (formData.get('documentType') as string) || ''
      service = (formData.get('service') as string) || ''
      tier = (formData.get('tier') as string) || ''
      wordCount = (formData.get('wordCount') as string) || ''
      deadline = (formData.get('deadline') as string) || ''
      instructions = (formData.get('instructions') as string) || ''
      intent = (formData.get('intent') as string) || 'quote'

      const file = formData.get('file') as File | null
      if (file && file.size > 0) {
        fileName = file.name
        const bytes = await file.arrayBuffer()
        attachments.push({
          filename: file.name,
          content: Buffer.from(bytes),
        })
      }
    } else {
      const body = await req.json()
      salutation = body.salutation || ''
      firstName = body.firstName || ''
      lastName = body.lastName || ''
      email = body.email || ''
      institution = body.institution || ''
      documentType = body.documentType || ''
      service = body.service || ''
      tier = body.tier || ''
      wordCount = body.wordCount ? String(body.wordCount) : ''
      deadline = body.deadline || ''
      instructions = body.instructions || ''
      intent = body.intent || 'quote'
      fileName = body.fileName || ''
    }

    const clientName = [salutation !== '—' ? salutation : '', firstName, lastName].filter(Boolean).join(' ')
    const serviceLabel = getServiceLabel(service, tier)
    const intentLabel = intent === 'start' ? 'START IMMEDIATELY (Invoice Request)' : 'QUOTE REQUEST'
    const quoteSheet = buildInternalQuoteCheatSheet({
      service,
      serviceLabel,
      wordCount,
      hasFile: attachments.length > 0 || Boolean(fileName),
      clientName: firstName || clientName || 'there',
      deadline,
    })

    // ── 1. Notify Micah & Joseph with Attached Manuscript ──────────────────────
    const adminNotification = await resend.emails.send({
      from: 'ScholarCrafted Intake <intake@scholarcrafted.com>',
      to: ['joseph@scholarcrafted.com', 'contact@scholarcrafted.com'],
      replyTo: email,
      subject: `[${intentLabel}] ${clientName} — ${serviceLabel}`,
      attachments: attachments.length > 0 ? attachments : undefined,
      html: `
        <div style="font-family: Georgia, serif; max-width: 640px; margin: 0 auto; color: #1a1a1a;">
          <div style="border-left: 4px solid #E65C38; padding-left: 24px; margin-bottom: 32px;">
            <p style="font-size: 12px; letter-spacing: 0.1em; color: #E65C38; text-transform: uppercase; margin: 0 0 8px;">
              New Project Brief — ${intentLabel}
            </p>
            <h1 style="font-size: 28px; margin: 0; line-height: 1.2;">${clientName}</h1>
            <p style="font-size: 16px; color: #666; margin: 4px 0 0;">${email}${institution ? ` · ${institution}` : ''}</p>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 32px;">
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 12px 0; font-size: 13px; color: #999; width: 160px; text-transform: uppercase; letter-spacing: 0.06em;">Service</td>
              <td style="padding: 12px 0; font-size: 15px; font-weight: 600;">${serviceLabel}</td>
            </tr>
            ${documentType ? `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 12px 0; font-size: 13px; color: #999; text-transform: uppercase; letter-spacing: 0.06em;">Document Type</td>
              <td style="padding: 12px 0; font-size: 15px;">${documentType}</td>
            </tr>` : ''}
            ${wordCount ? `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 12px 0; font-size: 13px; color: #999; text-transform: uppercase; letter-spacing: 0.06em;">Word Count</td>
              <td style="padding: 12px 0; font-size: 15px;">${Number(wordCount).toLocaleString()} words</td>
            </tr>` : ''}
            ${deadline ? `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 12px 0; font-size: 13px; color: #999; text-transform: uppercase; letter-spacing: 0.06em;">Deadline</td>
              <td style="padding: 12px 0; font-size: 15px;">${deadline}</td>
            </tr>` : ''}
            ${fileName ? `
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 12px 0; font-size: 13px; color: #999; text-transform: uppercase; letter-spacing: 0.06em;">Attached File</td>
              <td style="padding: 12px 0; font-size: 15px; font-weight: 600; color: #E65C38;">📎 ${fileName} (Attached to this email)</td>
            </tr>` : ''}
          </table>

          ${instructions ? `
          <div style="background: #f9f8f6; border: 1px solid #eee; padding: 20px; margin-bottom: 32px;">
            <p style="font-size: 12px; color: #999; text-transform: uppercase; letter-spacing: 0.06em; margin: 0 0 8px;">Special Instructions</p>
            <p style="font-size: 15px; line-height: 1.7; margin: 0; color: #333;">${instructions}</p>
          </div>` : ''}

          <div style="background: ${intent === 'start' ? '#E65C38' : '#1a1a1a'}; color: #fff; padding: 20px 24px; margin-bottom: 24px;">
            <p style="margin: 0; font-size: 14px; line-height: 1.6;">
              ${intent === 'start'
                ? '⚡ <strong>Client wants to start immediately.</strong> Send 50% deposit invoice within 24 hours. Reply to this email goes directly to the client.'
                : '📋 <strong>Quote requested.</strong> Send scoped quote within 24 hours. Reply to this email goes directly to the client.'}
            </p>
          </div>

          <!-- INTERNAL QUOTE CHEAT SHEET (ADMIN ONLY - NEVER SENT TO CLIENT) -->
          <div style="background: #f4f6f9; border: 2px dashed #475569; padding: 20px 24px; font-family: -apple-system, BlinkMacSystemFont, sans-serif;">
            <p style="margin: 0 0 10px; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #334155;">
              INTERNAL QUOTE CHEAT SHEET (FOR JOSEPH — DO NOT FORWARD)
            </p>
            <p style="margin: 0 0 8px; font-size: 14px; color: #0f172a;">
              <strong>Benchmarks:</strong> ${quoteSheet.benchmarkSummary}
            </p>
            <p style="margin: 0 0 12px; font-size: 13px; color: #334155;">
              <strong>Suggested Turnaround &amp; Structure:</strong> ${quoteSheet.turnaroundNote}
            </p>
            <p style="margin: 0 0 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #475569;">
              Ready-to-Tweak 24h Reply Draft:
            </p>
            <pre style="white-space: pre-wrap; font-family: Georgia, serif; font-size: 13px; line-height: 1.65; background: #ffffff; border: 1px solid #cbd5e1; padding: 14px; margin: 0; color: #1e293b;">${escapeHtml(quoteSheet.replyDraft)}</pre>
          </div>
        </div>
      `,
    })

    if (adminNotification.error) {
      console.error('[submit-project] Resend admin notification error:', adminNotification.error)
      return NextResponse.json(
        { success: false, error: 'Failed to deliver project brief' },
        { status: 502 },
      )
    }

    // ── 2. Confirm to client ───────────────────────────────────────────────────
    if (email) {
      const clientConfirmation = await resend.emails.send({
        from: 'ScholarCrafted Editorial Desk <contact@scholarcrafted.com>',
        to: email,
        subject: `Brief received: ${intent === 'start' ? 'invoice incoming' : 'quote incoming'} · ScholarCrafted`,
        html: `
          <div style="font-family: Georgia, serif; max-width: 580px; margin: 0 auto; color: #1a1a1a;">
            <div style="border-top: 3px solid #E65C38; padding-top: 32px; margin-bottom: 32px;">
              <p style="font-size: 13px; color: #E65C38; letter-spacing: 0.1em; text-transform: uppercase; margin: 0 0 16px;">ScholarCrafted</p>
              <h1 style="font-size: 26px; line-height: 1.2; margin: 0 0 16px;">Brief received, ${firstName}.</h1>
              <p style="font-size: 16px; line-height: 1.7; color: #444; margin: 0;">
                ${intent === 'start'
                  ? `We have received your project brief for <strong>${serviceLabel}</strong> and our editorial desk will send your 50% deposit invoice within the next 24 hours. Work commences upon receipt of payment.`
                  : `We have received your project brief for <strong>${serviceLabel}</strong> and our editorial desk will send a scoped quote within the next 24 hours.`}
              </p>
            </div>

            <div style="border-left: 2px solid #eee; padding-left: 20px; margin-bottom: 32px;">
              <p style="font-size: 13px; color: #999; margin: 0 0 4px;">What you submitted</p>
              <p style="font-size: 15px; margin: 0; color: #333;">
                ${serviceLabel}${wordCount ? ` · ${Number(wordCount).toLocaleString()} words` : ''}${deadline ? ` · Deadline ${deadline}` : ''}
              </p>
            </div>

            <p style="font-size: 15px; line-height: 1.7; color: #444; margin: 0 0 24px;">
              If you have any additional files or context, simply reply to this email. All manuscripts are handled under strict NDA and reviewed by our doctoral editorial team.
            </p>

            <p style="font-size: 15px; line-height: 1.7; color: #444; margin: 0 0 32px;">
              ScholarCrafted Editorial Desk<br>
              <span style="color: #999; font-size: 13px;">Faculty-Directed Manuscript Production</span>
            </p>

            <div style="border-top: 1px solid #eee; padding-top: 20px;">
              <p style="font-size: 12px; color: #bbb; margin: 0;">
                Strictly Confidential · No AI applied to your manuscript · scholarcrafted.com
              </p>
            </div>
          </div>
        `,
      })

      if (clientConfirmation.error) {
        console.error('[submit-project] Resend client confirmation error:', clientConfirmation.error)
      }
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('[submit-project] error:', error)
    return NextResponse.json({ success: false, error: 'Failed to send' }, { status: 500 })
  }
}

function getServiceLabel(service: string, tier: string): string {
  const serviceMap: Record<string, string> = {
    'journal-article': 'Journal Article or Dissertation Chapter',
    'book-monograph': 'Book Monograph or University Press Proposal',
    'edited-handbook': 'Edited Volume or Multi-Contributor Handbook',
    'grant-fellowship': 'Research Grant or Fellowship Proposal',
    'full-dissertation': "Full Dissertation or Master's Thesis (Pre-Defense)",
    'rnr-rebuttal': 'Revise & Resubmit (R&R) Response & Overhaul',
    'bespoke-latex': 'Bespoke Project, Multi-Author Volume, or LaTeX / Typst',
    diagnostic: 'Express Structural & Rigor Diagnostic',
    'track-a': 'Journal Pipeline: Thesis-to-Journal & Paper Preparation',
    'track-b': 'Book Pipeline: Monograph & University Press Architecture',
    scope: 'Custom Milestone Project Scope',
    custom: 'Custom Milestone Project Scope',
    editing: 'Editing & Compliance',
    'ai-audit': 'AI Manuscript Audit',
    publication: 'Publication Support',
    journal: 'Journal Publication Support',
    book: 'Book Manuscript Publishing',
  }
  const tierMap: Record<string, string> = {
    'journal-article': 'Journal Article / Chapter',
    'book-monograph': 'Book Monograph / Proposal',
    'edited-handbook': 'Edited Volume / Handbook',
    'grant-fellowship': 'Grant / Fellowship Proposal',
    'full-dissertation': 'Dissertation / Thesis',
    'rnr-rebuttal': 'R&R Response',
    'bespoke-latex': 'Bespoke / Multi-Author',
    diagnostic: 'Express Diagnostic',
    'track-a': 'Journal Pipeline',
    'track-b': 'Monograph Pipeline',
    advanced: 'Advanced Editing',
    premium: 'Premium Editing',
    scientific: 'Scientific Editing Pro',
    single: 'Single Audit',
    bundle: 'Bundle Audit',
    essentials: 'Essentials Pack',
    pro: 'Pro Pack',
    full: 'Full Publication Pack',
  }
  const svc = serviceMap[service] || service
  if (!tier || tier === service) return svc
  const t = tierMap[tier] || tier
  return t && t !== svc ? `${svc} — ${t}` : svc
}

function escapeHtml(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function roundToTen(n: number): number {
  return Math.max(150, Math.round(n / 10) * 10)
}

function buildInternalQuoteCheatSheet(input: {
  service: string
  serviceLabel: string
  wordCount: string
  hasFile: boolean
  clientName: string
  deadline: string
}): { benchmarkSummary: string; turnaroundNote: string; replyDraft: string } {
  const words = Number(String(input.wordCount || '').replace(/[^0-9]/g, '')) || 0
  const calendly = 'https://calendly.com/misedajoseph-30-minutes-call/discovery-session'

  let benchmarkSummary = ''
  let turnaroundNote = ''

  if (input.service === 'grant-fellowship') {
    benchmarkSummary =
      'Core Project Statement/Narrative: $650–$950 · Full Grant/Fellowship Dossier: $1,500–$2,400'
    turnaroundNote = '5–7 business days (Core Narrative) or 10–14 days (Full Dossier). 50% deposit / 50% on delivery.'
  } else if (input.service === 'edited-handbook') {
    benchmarkSummary =
      'Proposal & CFP Kit: $480–$750 · Chapter Harmonization: $120–$160/ch (or $0.0425/w for full line edit) · Full Volume Coord (16–20 ch): $2,400–$3,200 (Indexing separate)'
    turnaroundNote = 'Rolling chapter batches aligned to press schedule. Carve out back-of-book indexing ($3/page) separately at proofs.'
  } else if (words > 0) {
    const lineCopy = roundToTen(words * 0.0425)
    const devEdit = roundToTen(words * 0.065)
    const sciPro = roundToTen(words * 0.095)
    const pilotNote =
      words >= 20000
        ? ` · Low-friction Pilot option (first ~10k words): $${roundToTen(10000 * 0.0425)}–$${roundToTen(10000 * 0.065)}`
        : ''
    benchmarkSummary = `Based on ${words.toLocaleString()} words → Line/Copyediting ($0.0425/w): $${lineCopy.toLocaleString()} · Developmental Editing + Citation Audit ($0.065/w): $${devEdit.toLocaleString()} · Dual-Pass / R&R Pro ($0.095/w): $${sciPro.toLocaleString()}${pilotNote}`
    turnaroundNote =
      words <= 10000
        ? '4–7 business days · Present ONE fixed fee (50/50 split) after inspecting draft quality.'
        : '7–14 business days (or split into 2 chapter milestones so upfront feels easy).'
  } else if (input.service === 'book-monograph') {
    benchmarkSummary =
      'Press Selection: $280 · Book Proposal Package: $480 · Full Monograph Editing: $0.0425–$0.065/w · Proofs: $350–$600 · Indexing: $3/page'
    turnaroundNote = '7–10 days for Proposal/Sample Chapter; stage-based milestones for full books.'
  } else {
    benchmarkSummary =
      'Line/Copyediting: $0.0425/w · Developmental Editing + Citation Audit: $0.065/w · Journal Packaging: $320–$560 flat'
    turnaroundNote = 'Ask for rough word count or 1 sample chapter before locking final flat fee.'
  }

  const deadlineBit = input.deadline ? ` ahead of your ${input.deadline} target` : ''

  const replyDraft = input.hasFile
    ? `Hi ${input.clientName},\n\nThank you for sending over your ${input.serviceLabel} brief and attached file. I have reviewed the scope${deadlineBit}.\n\nBased on what you need, I recommend [Line & Copyediting + APA/Style Citation Audit / Developmental Editing] delivered in Microsoft Word Track Changes with margin notes and an editorial summary memo.\n\n- Fixed Project Fee: $[INSERT FEE] (split 50% to initiate, 50% upon delivery)\n- Confirmed Turnaround: [INSERT DAYS] business days\n- Coverage: Includes follow-up alignment pass on our edits under strict NDA (100% COPE-compliant)\n\nIf you'd like to talk through any details first, feel free to grab a relaxed 30-min slot here: ${calendly}\n\nOtherwise, just reply to confirm and I'll send the starter invoice so we can get underway.\n\nWarm regards,\nJoseph\nScholarCrafted Editorial Desk`
    : `Hi ${input.clientName},\n\nThank you for reaching out regarding your ${input.serviceLabel}${deadlineBit}.\n\nTo give you an exact fixed-fee quote and confirmed turnaround (no guessing), could you reply with either a sample chapter / current draft or a rough word-count estimate? Everything you share is held under strict confidentiality/NDA.\n\nIf you're still in the early planning stage and would rather talk it through live for 20–30 minutes, you can book a relaxed Intro Session directly here: ${calendly}\n\nLooking forward to helping you move this forward cleanly.\n\nWarm regards,\nJoseph\nScholarCrafted Editorial Desk`

  return { benchmarkSummary, turnaroundNote, replyDraft }
}
