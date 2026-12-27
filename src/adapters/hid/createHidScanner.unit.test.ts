import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createHidScanner,
  SCAN_IDLE_MS,
  SCAN_WATCH_MS,
  type HidScanner,
} from './createHidScanner';

function attachField(scanner: HidScanner) {
  const node = document.createElement('textarea');
  document.body.append(node);
  scanner.attach(node);
  return node;
}

function typeInto(node: HTMLTextAreaElement, value: string) {
  node.value = value;
  node.dispatchEvent(new Event('input', { bubbles: true }));
}

describe('createHidScanner', () => {
  let scanner: HidScanner;
  let node: HTMLTextAreaElement;

  beforeEach(() => {
    vi.useFakeTimers();
    scanner = createHidScanner();
    node = attachField(scanner);
  });

  afterEach(() => {
    scanner.disarm();
    scanner.attach(null);
    node.remove();
    vi.useRealTimers();
  });

  it('does not take focus until armed', () => {
    expect(document.activeElement).not.toBe(node);
  });

  it('focuses the capture field after arm', () => {
    scanner.arm();

    expect(document.activeElement).toBe(node);
  });

  it('reports scan start on the first captured character', () => {
    const onScanStart = vi.fn();
    const onScan = vi.fn();
    scanner.subscribeToScanStart(onScanStart);
    scanner.subscribe(onScan);
    scanner.arm();

    typeInto(node, 'A');

    expect(onScanStart).toHaveBeenCalledTimes(1);
    expect(onScan).not.toHaveBeenCalled();
  });

  it('delivers the payload through the Scanner port after the idle pause', () => {
    const onScan = vi.fn();
    scanner.subscribe(onScan);
    scanner.arm();

    typeInto(node, 'ABC123');
    vi.advanceTimersByTime(SCAN_IDLE_MS - 1);
    expect(onScan).not.toHaveBeenCalled();

    vi.advanceTimersByTime(1);
    expect(onScan).toHaveBeenCalledWith('ABC123');
  });

  it('keeps brief line pauses inside one scan', () => {
    const onScan = vi.fn();
    scanner.subscribe(onScan);
    scanner.arm();

    typeInto(node, 'LINE1\n');
    vi.advanceTimersByTime(150);
    expect(onScan).not.toHaveBeenCalled();

    typeInto(node, 'LINE1\nLINE2');
    vi.advanceTimersByTime(SCAN_IDLE_MS);

    expect(onScan).toHaveBeenCalledWith('LINE1\nLINE2');
  });

  it('ignores an empty buffer', () => {
    const onScan = vi.fn();
    scanner.subscribe(onScan);
    scanner.arm();

    vi.advanceTimersByTime(SCAN_IDLE_MS + SCAN_WATCH_MS);

    expect(onScan).not.toHaveBeenCalled();
  });

  it('completes a scan when the field value changes without an input event', () => {
    const onScanStart = vi.fn();
    const onScan = vi.fn();
    scanner.subscribeToScanStart(onScanStart);
    scanner.subscribe(onScan);
    scanner.arm();

    node.value = 'ABC123';
    vi.advanceTimersByTime(SCAN_WATCH_MS);
    expect(onScanStart).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(SCAN_IDLE_MS);
    expect(onScan).toHaveBeenCalledWith('ABC123');
  });

  it('clears the field and keeps focus after a completed scan', () => {
    scanner.subscribe(() => {});
    scanner.arm();

    typeInto(node, 'ABC123');
    vi.advanceTimersByTime(SCAN_IDLE_MS);

    expect(node.value).toBe('');
    expect(document.activeElement).toBe(node);
  });

  it('restores focus after blur while armed', () => {
    scanner.arm();
    node.blur();
    node.dispatchEvent(new FocusEvent('blur'));
    vi.advanceTimersByTime(0);

    expect(document.activeElement).toBe(node);
  });

  it('does not reclaim focus after disarm', () => {
    scanner.arm();
    scanner.disarm();
    node.blur();
    node.dispatchEvent(new FocusEvent('blur'));
    vi.advanceTimersByTime(0);

    expect(document.activeElement).not.toBe(node);
  });

  it('stops an in-progress scan when disarmed', () => {
    const onScan = vi.fn();
    scanner.subscribe(onScan);
    scanner.arm();

    typeInto(node, 'ABC123');
    scanner.disarm();
    vi.advanceTimersByTime(SCAN_IDLE_MS);

    expect(onScan).not.toHaveBeenCalled();
  });

  it('stops delivering scans after unsubscribe', () => {
    const onScan = vi.fn();
    const unsubscribe = scanner.subscribe(onScan);
    scanner.arm();
    unsubscribe();

    typeInto(node, 'ABC123');
    vi.advanceTimersByTime(SCAN_IDLE_MS);

    expect(onScan).not.toHaveBeenCalled();
  });
});
