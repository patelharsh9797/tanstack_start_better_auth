import { createServerFn } from '@tanstack/react-start'

import { authMiddleware } from './auth-middleware'

export const getUser = createServerFn({ method: 'GET' })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context?.user?.id ?? null
  })

export const getUserID = createServerFn({ method: 'GET' })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context?.user?.id ?? null
  })

export const getAvatar = createServerFn({ method: 'GET' })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    return context?.user?.image ?? null
  })