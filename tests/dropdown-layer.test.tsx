// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Button } from '../src/components/Button.js';
import { DropdownMenu } from '../src/components/DropdownMenu.js';
import { Modal } from '../src/components/Modal.js';
import { Popover } from '../src/components/Popover.js';

afterEach(() => {
  cleanup();
  document.body.style.overflow = '';
});

function renderMenu(onSelect = vi.fn()) {
  render(
    <DropdownMenu
      trigger={<Button>메뉴</Button>}
      items={[
        { key: 'a', label: '첫째', onSelect },
        { key: 'b', label: '둘째', disabled: true },
        { key: 'c', label: '셋째' },
      ]}
    />
  );
  return onSelect;
}

describe('DropdownMenu keyboard', () => {
  it('focuses the first item on open and moves with arrows/Home/End', () => {
    renderMenu();
    fireEvent.click(screen.getByText('메뉴'));
    expect(document.activeElement?.textContent).toBe('첫째');

    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    // Disabled item is skipped.
    expect(document.activeElement?.textContent).toBe('셋째');

    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    expect(document.activeElement?.textContent).toBe('첫째');

    fireEvent.keyDown(document.activeElement!, { key: 'ArrowUp' });
    expect(document.activeElement?.textContent).toBe('셋째');

    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(document.activeElement?.textContent).toBe('첫째');

    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(document.activeElement?.textContent).toBe('셋째');
  });

  it('opens with ArrowUp on the trigger focusing the last item', () => {
    renderMenu();
    const trigger = screen.getByText('메뉴');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'ArrowUp' });
    expect(screen.getByRole('menu')).toBeTruthy();
    expect(document.activeElement?.textContent).toBe('셋째');
  });

  it('returns focus to the trigger on Escape and on select', () => {
    const onSelect = renderMenu();
    const trigger = screen.getByText('메뉴');
    fireEvent.click(trigger);
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);

    fireEvent.click(trigger);
    fireEvent.click(screen.getByText('첫째'));
    expect(onSelect).toHaveBeenCalled();
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});

describe('layer stack Escape', () => {
  it('closes only the popover inside a modal on first Escape', () => {
    function Harness() {
      const [open, setOpen] = useState(true);
      return (
        <Modal open={open} onClose={() => setOpen(false)} title="모달">
          <Popover trigger={<Button>팝오버 열기</Button>} title="팝">
            팝 내용
          </Popover>
        </Modal>
      );
    }
    render(<Harness />);
    fireEvent.click(screen.getByText('팝오버 열기'));
    expect(screen.getByText('팝 내용')).toBeTruthy();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('팝 내용')).toBeNull();
    expect(screen.getByText('모달')).toBeTruthy();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('모달')).toBeNull();
  });

  it('closes only the dropdown inside a modal on first Escape', () => {
    function Harness() {
      const [open, setOpen] = useState(true);
      return (
        <Modal open={open} onClose={() => setOpen(false)} title="모달">
          <DropdownMenu
            trigger={<Button>메뉴</Button>}
            items={[{ key: 'a', label: '항목' }]}
          />
        </Modal>
      );
    }
    render(<Harness />);
    fireEvent.click(screen.getByText('메뉴'));
    expect(screen.getByRole('menu')).toBeTruthy();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(screen.getByText('모달')).toBeTruthy();
    // Focus returns to the menu trigger inside the modal.
    expect(document.activeElement?.textContent).toBe('메뉴');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('모달')).toBeNull();
  });
});
