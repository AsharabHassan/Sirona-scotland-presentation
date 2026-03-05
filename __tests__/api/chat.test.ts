import { POST } from '@/app/api/chat/route'
import { NextRequest } from 'next/server'

// next/server requires the Web Fetch API (Request, Response) which is not
// available in the jsdom/Node test environment, so we mock the entire module.
jest.mock('next/server', () => {
  const mockNextResponse = {
    json: (body: unknown, init?: { status?: number }) => ({
      status: init?.status ?? 200,
      json: async () => body,
    }),
  }
  return {
    NextRequest: jest.fn(),
    NextResponse: mockNextResponse,
  }
})

// The Anthropic client is instantiated at module load time in route.ts, so the
// mock must provide a proper __esModule default export that works as a constructor.
jest.mock('@anthropic-ai/sdk', () => {
  const mockCreate = jest.fn().mockResolvedValue({
    content: [{ type: 'text', text: 'This is a test response from Claude.' }],
  })
  const MockAnthropic = jest.fn().mockImplementation(() => ({
    messages: { create: mockCreate },
  }))
  return {
    __esModule: true,
    default: MockAnthropic,
  }
})

test('POST /api/chat returns Claude response text', async () => {
  const req = {
    json: async () => ({ message: 'Tell me about your marketing AI' }),
  } as unknown as NextRequest
  const res = await POST(req)
  const data = await res.json()
  expect(res.status).toBe(200)
  expect(data.reply).toBe('This is a test response from Claude.')
})

test('POST /api/chat returns 400 if message is missing', async () => {
  const req = {
    json: async () => ({}),
  } as unknown as NextRequest
  const res = await POST(req)
  expect(res.status).toBe(400)
})
