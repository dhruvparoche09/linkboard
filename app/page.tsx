'use client'

import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../lib/firebase'
import Header from '../components/Header'
import LinkCard from '../components/LinkCard'

type LinkItem = {
  url: string
}

export default function Home() {
  const [links, setLinks] = useState<LinkItem[]>([])

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, 'links'))
      setLinks(snap.docs.map(d => d.data() as LinkItem))
    }
    load()
  }, [])

  return (
    <>
      <Header />
      <main className="grid md:grid-cols-3 gap-6 p-6">
        {links.map((l, i) => (
          <LinkCard key={i} url={l.url} />
        ))}
      </main>
    </>
  )
}
