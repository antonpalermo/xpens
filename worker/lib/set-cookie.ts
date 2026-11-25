import { env } from 'cloudflare:workers'

import type { Context } from 'hono'
import { setSignedCookie } from 'hono/cookie'

export default function setCookie(
    context: Context,
    name: string,
    value: string
) {
    return setSignedCookie(context, name, value, env.COOKIE_SECRET, {
        path: '/',
        secure: true,
        httpOnly: true
    })
}
