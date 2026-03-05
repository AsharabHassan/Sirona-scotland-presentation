import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import AskMeModal from '@/components/ui/AskMeModal'

// Mock fetch
global.fetch = jest.fn().mockResolvedValue({
  ok: true,
  json: async () => ({ reply: 'Our marketing AI optimises your campaigns 24/7.' }),
}) as jest.Mock

// Mock Web Speech API
const mockSpeak = jest.fn()
const mockCancel = jest.fn()
Object.defineProperty(window, 'speechSynthesis', {
  value: { speak: mockSpeak, cancel: mockCancel, speaking: false },
  writable: true,
})
;(global as any).SpeechSynthesisUtterance = jest.fn().mockImplementation((text: string) => ({ text }))

beforeEach(() => {
  jest.clearAllMocks()
})

test('renders nothing when closed', () => {
  const { container } = render(<AskMeModal isOpen={false} onClose={jest.fn()} />)
  expect(container.firstChild).toBeNull()
})

test('renders input when open', () => {
  render(<AskMeModal isOpen={true} onClose={jest.fn()} />)
  expect(screen.getByPlaceholderText(/ask me anything/i)).toBeInTheDocument()
})

test('submits question and shows reply', async () => {
  render(<AskMeModal isOpen={true} onClose={jest.fn()} />)
  const input = screen.getByPlaceholderText(/ask me anything/i)
  fireEvent.change(input, { target: { value: 'What does marketing AI do?' } })
  const form = input.closest('form')!
  fireEvent.submit(form)
  await waitFor(() => {
    expect(screen.getByText(/optimises your campaigns/i)).toBeInTheDocument()
  })
})

test('calls onClose when close button clicked', () => {
  const onClose = jest.fn()
  render(<AskMeModal isOpen={true} onClose={onClose} />)
  fireEvent.click(screen.getByLabelText('Close'))
  expect(onClose).toHaveBeenCalledTimes(1)
})
