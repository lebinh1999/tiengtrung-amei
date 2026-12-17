import { render, screen } from '@testing-library/react';
import HomePage from './page';

describe('HomePage', () => {
  it('hiển thị tiêu đề và liên kết tới khóa học HSK4', () => {
    render(<HomePage />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ôn tập tiếng Trung HSK');
    expect(screen.getByRole('link', { name: /HSK4/ })).toHaveAttribute('href', '/hsk4');
  });
});
