import { redirect } from 'next/navigation'

const CALENDLY_URL =
  'https://calendly.com/misedajoseph-30-minutes-call/discovery-session'

export default function ConsultationRedirectPage() {
  redirect(CALENDLY_URL)
}
