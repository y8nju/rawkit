// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Avatar } from '../src/components/Avatar.js';
import { AvatarGroup } from '../src/components/AvatarGroup.js';
import { Breadcrumb } from '../src/components/Breadcrumb.js';
import { Calendar, DatePicker } from '../src/components/DatePicker.js';
import { InputNumber } from '../src/components/InputNumber.js';
import { Pagination } from '../src/components/Pagination.js';
import { Rate } from '../src/components/Rate.js';
import { ToastProvider, useToast } from '../src/components/Toast.js';

afterEach(cleanup);

describe('localizable labels', () => {
  it('Calendar uses custom weekdays and month labels', () => {
    render(
      <Calendar
        weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
        prevMonthLabel="Previous month"
        nextMonthLabel="Next month"
      />
    );
    expect(screen.getByText('Su')).toBeTruthy();
    expect(screen.getByLabelText('Previous month')).toBeTruthy();
    expect(screen.getByLabelText('Next month')).toBeTruthy();
  });

  it('Calendar keeps Korean defaults', () => {
    render(<Calendar />);
    expect(screen.getByText('일')).toBeTruthy();
    expect(screen.getByLabelText('이전 달')).toBeTruthy();
    expect(screen.getByLabelText('다음 달')).toBeTruthy();
  });

  it('DatePicker forwards labels and uses custom clear label', () => {
    render(
      <DatePicker
        defaultValue={new Date(2026, 0, 15)}
        clearable
        clearLabel="Clear date"
        weekdays={['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']}
        prevMonthLabel="Previous month"
        nextMonthLabel="Next month"
      />
    );
    expect(screen.getByLabelText('Clear date')).toBeTruthy();
    fireEvent.click(screen.getByText('2026-01-15'));
    expect(screen.getByText('Su')).toBeTruthy();
    expect(screen.getByLabelText('Previous month')).toBeTruthy();
  });

  it('Pagination uses custom labels and page template', () => {
    render(
      <Pagination
        page={3}
        totalPages={12}
        onPageChange={vi.fn()}
        ariaLabel="Pagination"
        prevLabel="Previous page"
        nextLabel="Next page"
        pageLabel="Go to page {page}"
      />
    );
    expect(screen.getByLabelText('Pagination')).toBeTruthy();
    expect(screen.getByLabelText('Previous page')).toBeTruthy();
    expect(screen.getByLabelText('Next page')).toBeTruthy();
    expect(screen.getByLabelText('Go to page 3')).toBeTruthy();
  });

  it('Pagination keeps Korean defaults with function page label', () => {
    render(<Pagination page={2} totalPages={5} onPageChange={vi.fn()} />);
    expect(screen.getByLabelText('페이지')).toBeTruthy();
    expect(screen.getByLabelText('이전 페이지')).toBeTruthy();
    expect(screen.getByLabelText('2 페이지')).toBeTruthy();
  });

  it('Rate uses custom rating and star labels', () => {
    render(
      <Rate
        defaultValue={3}
        ratingLabel={(value, count) => `Rated ${value} out of ${count}`}
        starLabel="Rate {value} stars"
      />
    );
    expect(screen.getByLabelText('Rated 3 out of 5')).toBeTruthy();
    expect(screen.getByLabelText('Rate 4 stars')).toBeTruthy();
  });

  it('Rate keeps Korean defaults', () => {
    render(<Rate defaultValue={3} />);
    expect(screen.getByLabelText('별점 3 / 5')).toBeTruthy();
    expect(screen.getByLabelText('4점')).toBeTruthy();
  });

  it('InputNumber uses custom stepper labels', () => {
    render(
      <InputNumber
        defaultValue={1}
        incrementLabel="Increase"
        decrementLabel="Decrease"
      />
    );
    expect(screen.getByLabelText('Increase')).toBeTruthy();
    expect(screen.getByLabelText('Decrease')).toBeTruthy();
  });

  it('AvatarGroup uses custom overflow label', () => {
    render(
      <AvatarGroup max={1} overflowLabel="{count} more people">
        <Avatar fallback="A" />
        <Avatar fallback="B" />
        <Avatar fallback="C" />
      </AvatarGroup>
    );
    expect(screen.getByLabelText('2 more people')).toBeTruthy();
  });

  it('AvatarGroup keeps Korean overflow default', () => {
    render(
      <AvatarGroup max={1}>
        <Avatar fallback="A" />
        <Avatar fallback="B" />
      </AvatarGroup>
    );
    expect(screen.getByLabelText('외 1명')).toBeTruthy();
  });

  it('ToastProvider closeLabel applies and per-toast option overrides', () => {
    function Trigger() {
      const { toast } = useToast();
      return (
        <>
          <button type="button" onClick={() => toast('기본')}>
            provider
          </button>
          <button
            type="button"
            onClick={() =>
              toast({ message: '개별', closeLabel: 'Dismiss this' })
            }
          >
            option
          </button>
        </>
      );
    }
    render(
      <ToastProvider closeLabel="Dismiss notification">
        <Trigger />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText('provider'));
    expect(screen.getByLabelText('Dismiss notification')).toBeTruthy();
    fireEvent.click(screen.getByText('option'));
    expect(screen.getByLabelText('Dismiss this')).toBeTruthy();
  });

  it('Breadcrumb uses custom aria label and keeps English default', () => {
    const { rerender } = render(
      <Breadcrumb ariaLabel="현재 위치" items={[{ label: '홈', href: '/' }, { label: '버튼' }]} />
    );
    expect(screen.getByLabelText('현재 위치')).toBeTruthy();
    rerender(<Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Button' }]} />);
    expect(screen.getByLabelText('breadcrumb')).toBeTruthy();
  });
});
