'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from '../lib/firebase'

export default function Header() {
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    await signOut(auth)
  }

  return (
    <header className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="font-bold text-xl">LinkBoard</h1>

      <div className="space-x-4">
        {!user ? (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">Signup</Link>
          </>
        ) : (
          <>
            <Link href="/post">Post Link</Link>
            <button
              onClick={handleLogout}
              className="text-red-600"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  )
}
