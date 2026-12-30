// @vitest-environment jsdom
import { useState } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { Modal } from '../src/components/Modal.js';

afterEach(() => {
  cleanup();
  document.body.style.overflow = '';
});

function NestedModals() {
  const [outer, setOuter] = useState(true);
  const [inner, setInner] = useState(true);
  return (
    <>
      <Modal open={outer} onClose={() => setOuter(false)} title="outer">
        <Modal open={inner} onClose={() => setInner(false)} title="inner">
          inner body
        </Modal>
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('closes only the topmost modal on Escape', () => {
    render(<NestedModals />);
    expect(screen.getByText('inner body')).toBeTruthy();
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('inner body')).toBeNull();
    expect(screen.getByText('outer')).toBeTruthy();
    // Outer modal still open: scroll stays locked.
    expect(document.body.style.overflow).toBe('hidden');

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByText('outer')).toBeNull();
    expect(document.body.style.overflow).toBe('');
  });

  it('portals the overlay to document.body', () => {
    const { container } = render(
      <Modal open onClose={() => {}} title="hello">
        body
      </Modal>
    );
    expect(container.querySelector('.rawkit-modal-overlay')).toBeNull();
    expect(document.body.querySelector('.rawkit-modal-overlay')).toBeTruthy();
  });
});
