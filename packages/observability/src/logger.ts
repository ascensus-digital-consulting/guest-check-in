import { isDebugLoggingEnabled } from './debug';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export type LogValue = string | number | boolean;

export type LogFields = {
  event: string;
  message: string;
  [key: string]: LogValue;
};

export type LogRecord = {
  timestamp: string;
  level: LogLevel;
  event: string;
  message: string;
  [key: string]: LogValue;
};

const DENIED_FIELDS = new Set([
  'password',
  'secret',
  'token',
  'authorization',
  'cookie',
  'email',
  'phone',
  'name',
  'ssn',
  'payload',
  'scan',
  'scanPayload',
  'pepper',
  'key',
  'privateKey',
  'ciphertext',
]);

function debugEnabled(): boolean {
  return isDebugLoggingEnabled({
    nodeEnv: process.env.NODE_ENV,
    vercelEnv: process.env.VERCEL_ENV,
    logDebug: process.env.LOG_DEBUG,
  });
}

function write(level: LogLevel, fields: LogFields): void {
  if (level === 'debug' && debugEnabled() !== true) {
    return;
  }

  const record: LogRecord = {
    timestamp: new Date().toISOString(),
    level,
    event: fields.event,
    message: fields.message,
  };

  for (const [key, value] of Object.entries(fields)) {
    if (key === 'event' || key === 'message' || DENIED_FIELDS.has(key)) {
      continue;
    }

    record[key] = value;
  }

  try {
    const line = JSON.stringify(record);
    if (level === 'error') {
      console.error(line);
      return;
    }

    console.log(line);
  } catch {
    console.error('observability log emit failed');
  }
}

export const logger = {
  debug(fields: LogFields): void {
    write('debug', fields);
  },
  info(fields: LogFields): void {
    write('info', fields);
  },
  warn(fields: LogFields): void {
    write('warn', fields);
  },
  error(fields: LogFields): void {
    write('error', fields);
  },
};
