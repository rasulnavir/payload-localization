import { getPayload } from 'payload'

import config from '@/payload.config'
import './styles.css'
import Link from 'next/link'

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ locale?: 'en' | 'az' }>
}) {
  const { locale = 'en' } = await searchParams

  const payloadConfig = await config
  const payload = await getPayload({ config: payloadConfig })
  const { docs: books } = await payload.find({ collection: 'books', locale })

  return (
    <>
      <Link href="/?locale=en">English</Link>
      <Link href="/?locale=az" style={{ marginLeft: 10 }}>
        Azerbaijani
      </Link>
      <pre style={{ marginTop: 20 }}>{JSON.stringify(books, null, 2)}</pre>
    </>
  )
}
