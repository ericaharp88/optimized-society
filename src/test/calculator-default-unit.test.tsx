import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';

vi.mock('@tanstack/react-router', () => ({
  createFileRoute: () => (options: { component: () => React.ReactNode }) => ({
    options,
    useSearch: () => ({}),
    useNavigate: () => vi.fn(),
  }),
}));
vi.mock('@/components/site', () => ({ pageHead: () => ({}) }));
import { Route } from '@/routes/calculator';

afterEach(cleanup);
describe('Calculator default measurement', () => {
  it('starts with mg selected and still allows mcg', () => {
    const Component = Route.options.component;
    if (!Component) throw new Error('Calculator component is missing');
    render(<Component />);
    expect(screen.getByTestId('unit-mg')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByTestId('unit-mcg')).toHaveAttribute('aria-pressed', 'false');
    fireEvent.change(screen.getByTestId('calc-peptide-mg'), { target: { value: '5' } });
    fireEvent.change(screen.getByTestId('calc-bac-ml'), { target: { value: '2' } });
    fireEvent.change(screen.getByTestId('calc-dose-value'), { target: { value: '0.25' } });
    expect(screen.getByTestId('calc-draw-units')).toHaveTextContent('10.0 units');
    fireEvent.click(screen.getByTestId('unit-mcg'));
    expect(screen.getByTestId('unit-mcg')).toHaveAttribute('aria-pressed', 'true');
  });
});