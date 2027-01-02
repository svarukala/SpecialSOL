import { describe, it, expect, vi, beforeEach } from 'vitest'
import { POST } from './route'
import { NextRequest } from 'next/server'

// Results for the two .single() calls a child submission makes: the ownership
// lookup on `children`, then the `feedback` insert.
const single = vi.fn()

vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn().mockResolvedValue({
    from: vi.fn().mockReturnValue({
      insert: vi.fn().mockReturnThis(),
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      single: (...args: unknown[]) => single(...args),
    }),
    auth: { getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'p1' } } }) },
  }),
}))

const post = (body: Record<string, unknown>) =>
  POST(new NextRequest('http://localhost/api/feedback', { method: 'POST', body: JSON.stringify(body) }))

const childFeedback = {
  submittedByType: 'child',
  submittedById: 'child-1',
  sessionId: 'session-1',
  questionId: 'q-1',
  category: 'child_confused',
}

describe('POST /api/feedback', () => {
  beforeEach(() => single.mockReset())

  it('creates feedback record and returns 201', async () => {
    single
      .mockResolvedValueOnce({ data: { id: 'child-1' }, error: null }) // child belongs to parent
      .mockResolvedValueOnce({ data: { id: 'fb-1' }, error: null }) // insert
    const res = await post(childFeedback)
    expect(res.status).toBe(201)
    expect(await res.json()).toEqual({ id: 'fb-1' })
  })

  it('returns 403 when the child does not belong to the parent', async () => {
    single.mockResolvedValueOnce({ data: null, error: null })
    const res = await post(childFeedback)
    expect(res.status).toBe(403)
  })

  it('returns 403 when a parent submits under another id', async () => {
    const res = await post({ ...childFeedback, submittedByType: 'parent', submittedById: 'someone-else' })
    expect(res.status).toBe(403)
    expect(single).not.toHaveBeenCalled()
  })
})
