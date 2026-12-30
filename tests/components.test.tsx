// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Accordion } from '../src/components/Accordion.js';
import { Pagination } from '../src/components/Pagination.js';
import { Progress } from '../src/components/Progress.js';
import { RadioGroup } from '../src/components/RadioGroup.js';
import { Textarea } from '../src/components/Textarea.js';
import { Tooltip } from '../src/components/Tooltip.js';

afterEach(cleanup);

describe('new components', () => {
  it('Textarea wires label, helper and error', () => {
    render(<Textarea label="메모" error="필수 입력" />);
    const field = screen.getByLabelText('메모');
    expect(field.getAttribute('aria-invalid')).toBe('true');
    expect(screen.getByRole('alert').textContent).toBe('필수 입력');
  });

  it('RadioGroup selects an option', () => {
    const onChange = vi.fn();
    render(
      <RadioGroup
        label="등급"
        options={[
          { value: 'a', label: 'A등급' },
          { value: 'b', label: 'B등급' },
        ]}
        onValueChange={onChange}
      />
    );
    fireEvent.click(screen.getByLabelText('B등급'));
    expect(onChange).toHaveBeenCalledWith('b');
  });

  it('Accordion opens one panel at a time in single mode', () => {
    render(
      <Accordion
        items={[
          { value: '1', title: '첫째', content: '내용1' },
          { value: '2', title: '둘째', content: '내용2' },
        ]}
      />
    );
    fireEvent.click(screen.getByText('첫째'));
    expect(screen.getByText('내용1')).toBeTruthy();
    fireEvent.click(screen.getByText('둘째'));
    expect(screen.queryByText('내용1')).toBeNull();
    expect(screen.getByText('내용2')).toBeTruthy();
  });

  it('Progress clamps value and reports percent', () => {
    render(<Progress value={150} label="진행률" showValue />);
    expect(screen.getByText('100%')).toBeTruthy();
    expect(
      screen.getByRole('progressbar').getAttribute('aria-valuenow')
    ).toBe('100');
  });

  it('Pagination navigates and marks current page', () => {
    function Harness() {
      const [page, setPage] = useState(5);
      return (
        <Pagination page={page} totalPages={20} onPageChange={setPage} />
      );
    }
    render(<Harness />);
    expect(screen.getByText('5').getAttribute('aria-current')).toBe('page');
    fireEvent.click(screen.getByLabelText('다음 페이지'));
    expect(screen.getByText('6').getAttribute('aria-current')).toBe('page');
  });

  it('Tooltip shows on focus and hides on Escape', () => {
    render(
      <Tooltip content="도움말" delay={0}>
        <button type="button">버튼</button>
      </Tooltip>
    );
    fireEvent.focus(screen.getByText('버튼'));
    expect(screen.getByRole('tooltip').textContent).toBe('도움말');
    fireEvent.keyDown(screen.getByText('버튼'), { key: 'Escape' });
    expect(screen.queryByRole('tooltip')).toBeNull();
  });
});
