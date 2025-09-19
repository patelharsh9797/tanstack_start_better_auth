import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { betterAuth } from 'better-auth'
import type { BetterAuthOptions } from 'better-auth'
import {db} from '@/server/db'
import * as schema from '@/server/db/schema'
import { env } from '@/env/server'

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema: schema,
  }),
  trustedOrigins: [env.BETTER_AUTH_URL],
  // emailAndPassword: {
  //   enabled: true,
  // },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day (every 1 day the session expiration is updated)
    // cookieCache: {
    //   enabled: true,
    //   maxAge: 5 * 60, // Cache duration in seconds
    // },
  },
  user: {
    additionalFields: {
      role: {
        type: Object.values(schema.roleEnum),
        input: false,
        required: true,
      },
    },
  },
  socialProviders: {
    github: {
      clientId: env.GITHUB_CLIENT_ID,
      clientSecret: env.GITHUB_CLIENT_SECRET,
    },
  },
  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ['github'],
    },
  },
  rateLimit: {
    window: 60, // time window in seconds
    max: 5, // max requests in the window
  },
} satisfies BetterAuthOptions)

// // To get session in server components
// export const getServerSession = cache(
//   async () =>
//     await auth.api.getSession({
//       headers: new Headers(getHeaders()),
//     }),
// )

export type BetterAuthType = typeof auth

export type Session = typeof auth.$Infer.Session
export type AuthUserType = Session['user']
