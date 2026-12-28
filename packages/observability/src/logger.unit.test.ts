import { afterEach, describe, expect, it, vi } from 'vitest';
import { logger } from './index';

describe('logger', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('writes one JSON record with the schema fields', () => {
    const write = vi.spyOn(console, 'log').mockImplementation(() => {});

    logger.info({
      event: 'hid.scan_complete',
      message: 'Scan completed',
      route: '/',
    });

    expect(write).toHaveBeenCalledTimes(1);
    const record = JSON.parse(String(write.mock.calls[0]?.[0]));
    expect(record).toMatchObject({
      level: 'info',
      event: 'hid.scan_complete',
      message: 'Scan completed',
      route: '/',
    });
    expect(typeof record.timestamp).toBe('string');
  });

  it('omits denied fields, including scan payloads', () => {
    const write = vi.spyOn(console, 'log').mockImplementation(() => {});

    logger.info({
      event: 'hid.scan_complete',
      message: 'Scan completed',
      payload: 'SECRET-SCAN',
      email: 'ada@example.com',
    });

    const line = String(write.mock.calls[0]?.[0]);
    expect(line).not.toContain('SECRET-SCAN');
    expect(line).not.toContain('ada@example.com');
    expect(JSON.parse(line)).toEqual({
      timestamp: JSON.parse(line).timestamp,
      level: 'info',
      event: 'hid.scan_complete',
      message: 'Scan completed',
    });
  });

  it('does not write debug records when the gate is off', () => {
    vi.stubEnv('NODE_ENV', 'production');
    vi.stubEnv('VERCEL_ENV', 'production');
    vi.stubEnv('LOG_DEBUG', '0');
    const write = vi.spyOn(console, 'log').mockImplementation(() => {});

    logger.debug({
      event: 'hid.scan_complete',
      message: 'Scan completed',
    });

    expect(write).not.toHaveBeenCalled();
  });

  it('writes debug records when NODE_ENV is development', () => {
    vi.stubEnv('NODE_ENV', 'development');
    const write = vi.spyOn(console, 'log').mockImplementation(() => {});

    logger.debug({
      event: 'hid.scan_complete',
      message: 'Scan completed',
    });

    expect(write).toHaveBeenCalledTimes(1);
  });

  it('writes error records to console.error', () => {
    const write = vi.spyOn(console, 'error').mockImplementation(() => {});

    logger.error({
      event: 'hid.scan_failed',
      message: 'Scan failed',
    });

    expect(write).toHaveBeenCalledTimes(1);
    expect(JSON.parse(String(write.mock.calls[0]?.[0])).level).toBe('error');
  });

  it('does not throw when JSON emission fails', () => {
    const write = vi.spyOn(console, 'log').mockImplementation(() => {
      throw new Error('console failed');
    });
    const fallback = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      logger.info({
        event: 'hid.scan_complete',
        message: 'Scan completed',
      });
    }).not.toThrow();
    expect(write).toHaveBeenCalledTimes(1);
    expect(fallback).toHaveBeenCalledWith('observability log emit failed');
  });
});
