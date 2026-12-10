import { getCachedSiteConfig } from '@/lib/site-data'
import ContactoClient from '@/components/ContactoClient'

export const revalidate = 43200

export default async function ContactoPage() {
  const siteConfig = await getCachedSiteConfig()
  return <ContactoClient contactData={siteConfig.contactData} />
}
