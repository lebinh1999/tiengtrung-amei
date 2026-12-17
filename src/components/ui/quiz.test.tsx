import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Quiz } from './quiz';

const questions = [{ question: '1+1？', options: ['一', '二', '三'], answer: 1 }];

describe('Quiz', () => {
  beforeEach(() => window.localStorage.clear());

  it('chấm điểm đúng và lưu điểm cao nhất', async () => {
    const user = userEvent.setup();
    render(<Quiz questions={questions} storageKey="test:quiz" />);
    const submit = screen.getByRole('button', { name: 'Chấm điểm' });
    expect(submit).toBeDisabled();
    await user.click(screen.getByLabelText(/二/));
    await user.click(submit);
    expect(screen.getByRole('status')).toHaveTextContent('1/1');
    expect(window.localStorage.getItem('test:quiz')).toBe('1');
  });
});
