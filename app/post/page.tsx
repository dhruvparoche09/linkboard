'use client'

import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../../lib/firebase'
import { useRouter } from 'next/navigation'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../../lib/firebase'

export default function PostLink() {
  const [user, setUser] = useState<any>(null)
  const [url, setUrl] = useState('')
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (!currentUser) {
        router.push('/login')
      } else {
        setUser(currentUser)
      }
    })

    return () => unsubscribe()
  }, [router])

  const handleSubmit = async () => {
    if (!url) {
      alert('Please enter a link')
      return
    }

    await addDoc(collection(db, 'links'), {
      url,
      postedBy: user.email,
      createdAt: serverTimestamp(),
    })

    alert('Link posted successfully')
    router.push('/')
  }

  if (!user) return null

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow w-96">
        <h2 className="text-xl font-bold mb-4">Post a Link</h2>

        <input
          type="text"
          placeholder="Paste your link here"
          className="border p-2 w-full mb-4"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="bg-black text-white w-full p-2 rounded"
        >
          Post Link
        </button>
      </div>
    </div>
  )
}
