import { createAuthClient } from 'better-auth/react'
import { inferAdditionalFields } from 'better-auth/client/plugins'
import type { BetterAuthType } from '.'
import { env } from '@/env/client'

export const authClient = createAuthClient({
  /** The base URL of the server (optional if you're using the same domain) */
  baseURL: env.VITE_BETTER_AUTH_URL,
  redirectTo: '/',

  plugins: [inferAdditionalFields<BetterAuthType>()],
})

export const { signIn, signUp, signOut, useSession, getSession } = authClient
