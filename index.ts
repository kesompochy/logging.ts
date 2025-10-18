type Level = 'debug' | 'info' | 'warn' | 'error';
const defaultLevel = 'info';

interface Logger {
  level: Level;
  debug: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
}

export const Levels: Record<Level, Level> = {
  debug: 'debug',
  info: 'info',
  warn: 'warn',
  error: 'error',
};

export const createLogger = (minLevel?: Level): Logger => {
  const activeLevel = minLevel || defaultLevel;
  const shouldLog = (level: Level) => {
    if (level === 'debug') {
      if (activeLevel === 'debug') return true;
      return false;
    }
    if (level === 'info') {
      if (activeLevel === 'debug') return true;
      if (activeLevel === 'info') return true;
      return false;
    }
    if (level === 'warn') {
      if (activeLevel === 'debug') return true;
      if (activeLevel === 'info') return true;
      if (activeLevel === 'warn') return true;
      return false;
    }
    if (level === 'error') {
      return true;
    }
    return false;
  };
  const logger: Logger = {
    level: activeLevel,
    debug: (...args: unknown[]) => {
      shouldLog('debug') ? console.log(...args) : true;
    },
    info: (...args: unknown[]) => {
      shouldLog('info') ? console.log(...args) : true;
    },
    warn: (...args: unknown[]) => {
      shouldLog('warn') ? console.warn(...args) : true;
    },
    error: (...args: unknown[]) => {
      shouldLog('error') ? console.error(...args) : true;
    },
  };
  return logger;
};
