import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SpeakButton } from './speak-button';

describe('SpeakButton', () => {
  afterEach(() => {
    Reflect.deleteProperty(window, 'speechSynthesis');
    Reflect.deleteProperty(window, 'SpeechSynthesisUtterance');
  });

  it('không hiển thị khi trình duyệt không hỗ trợ đọc', () => {
    render(<SpeakButton text="你好" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('đọc đúng văn bản tiếng Trung khi bấm', async () => {
    const spoken: string[] = [];
    Object.assign(window, {
      speechSynthesis: {
        getVoices: () => [],
        cancel: () => {},
        speak: (u: { text: string }) => spoken.push(u.text),
      },
      SpeechSynthesisUtterance: class {
        constructor(public text: string) {}
        lang = '';
        rate = 1;
      },
    });
    render(<SpeakButton text="你好" label="Nghe từ" />);
    await userEvent.click(screen.getByRole('button', { name: 'Nghe từ' }));
    expect(spoken).toEqual(['你好']);
  });
});
