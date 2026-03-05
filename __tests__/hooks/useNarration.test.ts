import { renderHook, act } from '@testing-library/react'
import { useNarration } from '@/hooks/useNarration'

const mockSpeak = jest.fn()
const mockCancel = jest.fn()

beforeEach(() => {
  mockSpeak.mockClear()
  mockCancel.mockClear()
  Object.defineProperty(window, 'speechSynthesis', {
    value: {
      speak: mockSpeak,
      cancel: mockCancel,
      speaking: false,
    },
    writable: true,
  })
  ;(global as any).SpeechSynthesisUtterance = jest.fn().mockImplementation((text: string) => ({ text }))
})

test('speak() calls speechSynthesis.speak with the given text', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.speak('Hello Sirona') })
  expect(mockSpeak).toHaveBeenCalledTimes(1)
  expect((global as any).SpeechSynthesisUtterance).toHaveBeenCalledWith('Hello Sirona')
})

test('cancel() calls speechSynthesis.cancel', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.cancel() })
  expect(mockCancel).toHaveBeenCalledTimes(1)
})

test('speak() cancels any existing speech before speaking', () => {
  const { result } = renderHook(() => useNarration())
  act(() => { result.current.speak('First') })
  act(() => { result.current.speak('Second') })
  expect(mockCancel).toHaveBeenCalledTimes(2)
  expect(mockSpeak).toHaveBeenCalledTimes(2)
})
