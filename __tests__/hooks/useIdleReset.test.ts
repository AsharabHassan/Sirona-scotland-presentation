import { renderHook, act } from '@testing-library/react'
import { useIdleReset } from '@/hooks/useIdleReset'

beforeEach(() => { jest.useFakeTimers() })
afterEach(() => { jest.useRealTimers() })

test('calls onReset after timeout elapses with no activity', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(5001) })
  expect(onReset).toHaveBeenCalledTimes(1)
})

test('does NOT call onReset before timeout', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(4999) })
  expect(onReset).not.toHaveBeenCalled()
})

test('resets timer on user activity (touchstart)', () => {
  const onReset = jest.fn()
  renderHook(() => useIdleReset({ timeoutMs: 5000, onReset }))
  act(() => { jest.advanceTimersByTime(4000) })
  act(() => { document.dispatchEvent(new Event('touchstart')) })
  act(() => { jest.advanceTimersByTime(4000) })
  expect(onReset).not.toHaveBeenCalled()
  act(() => { jest.advanceTimersByTime(1001) })
  expect(onReset).toHaveBeenCalledTimes(1)
})
