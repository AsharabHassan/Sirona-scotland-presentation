import { render, screen, fireEvent } from '@testing-library/react'
import BottomNav from '@/components/ui/BottomNav'

const defaultProps = {
  current: 'marketing' as const,
  onNavigate: jest.fn(),
  onNext: jest.fn(),
  onBack: jest.fn(),
}

beforeEach(() => {
  jest.clearAllMocks()
})

test('renders Next and Back buttons', () => {
  render(<BottomNav {...defaultProps} />)
  expect(screen.getByText(/next/i)).toBeInTheDocument()
  expect(screen.getByText(/back/i)).toBeInTheDocument()
})

test('calls onNext when Next is clicked', () => {
  render(<BottomNav {...defaultProps} />)
  fireEvent.click(screen.getByText(/next/i))
  expect(defaultProps.onNext).toHaveBeenCalledTimes(1)
})

test('calls onBack when Back is clicked', () => {
  render(<BottomNav {...defaultProps} />)
  fireEvent.click(screen.getByText(/back/i))
  expect(defaultProps.onBack).toHaveBeenCalledTimes(1)
})

test('renders the three pillar navigation dots', () => {
  render(<BottomNav {...defaultProps} />)
  expect(screen.getByLabelText('Marketing AI')).toBeInTheDocument()
  expect(screen.getByLabelText('Creative AI')).toBeInTheDocument()
  expect(screen.getByLabelText('Sales AI')).toBeInTheDocument()
})
