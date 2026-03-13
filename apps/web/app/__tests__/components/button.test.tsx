import { render, screen } from '@testing-library/react'
import { Button } from '@/components/ui/button'

describe('Button Component', () => {
  it('renders correctly with default props', () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole('button', { name: /click me/i })
    expect(button).toBeInTheDocument()
    expect(button).toHaveClass('h-10') // default size
  })

  it('applies primary variant classes', () => {
    render(<Button variant="primary">Forge</Button>)
    const button = screen.getByRole('button', { name: /forge/i })
    expect(button).toHaveClass('bg-teal-500')
    expect(button).toHaveClass('glow')
  })

  it('renders as a child when asChild is true', () => {
    render(
      <Button asChild>
        <a href="/test">Link Button</a>
      </Button>
    )
    const link = screen.getByRole('link', { name: /link button/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveClass('inline-flex')
  })
})
