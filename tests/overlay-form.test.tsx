// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button } from '../src/components/Button.js';
import { DatePicker } from '../src/components/DatePicker.js';
import { Drawer } from '../src/components/Drawer.js';
import { DropdownMenu } from '../src/components/DropdownMenu.js';
import { InputNumber } from '../src/components/InputNumber.js';
import { Popover } from '../src/components/Popover.js';
import { Rate } from '../src/components/Rate.js';
import { Segmented } from '../src/components/Segmented.js';
import { Slider } from '../src/components/Slider.js';
import { Steps } from '../src/components/Steps.js';

afterEach(() => {
  cleanup();
  document.body.style.overflow = '';
});

describe('overlay components', () => {
  it('DropdownMenu opens, selects and closes', () => {
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        trigger={<Button>메뉴</Button>}
        items={[
          { key: 'edit', label: '수정', onSelect },
          { key: 'del', label: '삭제', danger: true },
        ]}
      />
    );
    fireEvent.click(screen.getByText('메뉴'));
    fireEvent.click(screen.getByText('수정'));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('Popover toggles and closes on Escape', () => {
    render(
      <Popover trigger={<Button>열기</Button>} title="제목">
        내용
      </Popover>
    );
    fireEvent.click(screen.getByText('열기'));
    expect(screen.getByRole('dialog')).toBeTruthy();
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
  });

  it('Drawer closes on Escape and restores scroll', () => {
    function Harness() {
      const [open, setOpen] = useState(true);
      return (
        <Drawer open={open} onClose={() => setOpen(false)} title="필터">
          본문
        </Drawer>
      );
    }
    render(<Harness />);
    expect(document.body.style.overflow).toBe('hidden');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('본문')).toBeNull();
    expect(document.body.style.overflow).toBe('');
  });
});

describe('form components', () => {
  it('DatePicker picks a date from the calendar', () => {
    const onChange = vi.fn();
    render(
      <DatePicker
        label="시작일"
        defaultValue={new Date(2026, 11, 30)}
        onValueChange={onChange}
      />
    );
    fireEvent.click(screen.getByText('2026-12-30'));
    fireEvent.click(screen.getByLabelText('2026-12-15'));
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 11, 15));
  });

  it('InputNumber steps within bounds', () => {
    const onChange = vi.fn();
    render(
      <InputNumber label="수량" defaultValue={9} max={10} onValueChange={onChange} />
    );
    fireEvent.click(screen.getByLabelText('증가'));
    expect(onChange).toHaveBeenCalledWith(10);
    expect((screen.getByLabelText('증가') as HTMLButtonElement).disabled).toBe(
      true
    );
  });

  it('Slider and Segmented and Rate report changes', () => {
    const onSlider = vi.fn();
    const onSegmented = vi.fn();
    const onRate = vi.fn();
    render(
      <>
        <Slider label="볼륨" defaultValue={10} onValueChange={onSlider} />
        <Segmented
          options={[
            { value: 'day', label: '일간' },
            { value: 'week', label: '주간' },
          ]}
          onValueChange={onSegmented}
        />
        <Rate onValueChange={onRate} />
      </>
    );
    fireEvent.change(screen.getByLabelText('볼륨'), {
      target: { value: '42' },
    });
    expect(onSlider).toHaveBeenCalledWith(42);
    fireEvent.click(screen.getByText('주간'));
    expect(onSegmented).toHaveBeenCalledWith('week');
    fireEvent.click(screen.getByLabelText('4점'));
    expect(onRate).toHaveBeenCalledWith(4);
  });

  it('Segmented joined variant adds the joined class', () => {
    render(
      <Segmented
        variant="joined"
        options={[
          { value: 'table', label: '테이블' },
          { value: 'calendar', label: '캘린더' },
        ]}
      />
    );
    expect(screen.getByRole('radiogroup').className).toContain(
      'rawkit-segmented--joined'
    );
    expect(
      screen.getByRole('radio', { name: '테이블' }).getAttribute('aria-checked')
    ).toBe('true');
  });

  it('Steps marks complete and current', () => {
    render(
      <Steps
        current={1}
        items={[
          { key: 'a', title: '입력' },
          { key: 'b', title: '확인' },
          { key: 'c', title: '완료' },
        ]}
      />
    );
    expect(screen.getByText('확인').closest('li')?.getAttribute('aria-current')).toBe(
      'step'
    );
    expect(screen.getByText('✓')).toBeTruthy();
  });
});
