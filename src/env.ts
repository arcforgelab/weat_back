import { z } from 'zod'
const Env = z.object({
    PORT: z.string().default("8000"),
    NODE_ENV: z.enum(['development','production']).default('development'),
    DOCS_USER: z.string(),
    DOCS_PASS: z.string(),
})

export type TEnv = z.infer<typeof Env>

export const env: TEnv = (() => {
    const r = Env.safeParse(Bun.env)
    if (!r.success) {
        console.error('ENV invalid:', r.error.flatten().fieldErrors)
        process.exit(1)
    }
    return r.data
})()