export type UsDrivingLicenceIdentity = {
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  licenceId: string;
};

const FIELD_CODES = [
  'DAC',
  'DAD',
  'DCT',
  'DCS',
  'DAB',
  'DAQ',
  'DBB',
  'DCG',
] as const;

const AAMVA_ELEMENT_IDS = [
  'DAA',
  'DAB',
  'DAC',
  'DAD',
  'DAG',
  'DAH',
  'DAI',
  'DAJ',
  'DAK',
  'DAQ',
  'DAR',
  'DAS',
  'DAT',
  'DAU',
  'DAV',
  'DAW',
  'DAX',
  'DAY',
  'DAZ',
  'DBA',
  'DBB',
  'DBC',
  'DBD',
  'DBG',
  'DBN',
  'DBS',
  'DCA',
  'DCB',
  'DCD',
  'DCE',
  'DCF',
  'DCG',
  'DCH',
  'DCI',
  'DCJ',
  'DCK',
  'DCL',
  'DCM',
  'DCN',
  'DCO',
  'DCP',
  'DCQ',
  'DCR',
  'DCS',
  'DCT',
  'DCU',
  'DDA',
  'DDB',
  'DDC',
  'DDD',
  'DDE',
  'DDF',
  'DDG',
  'DDH',
  'DDI',
  'DDJ',
  'DDK',
  'DDL',
  'DDM',
  'DDN',
  'DDO',
  'DDP',
  'SCV',
  'SIG',
] as const;

const ABSENT_MARKERS = new Set(['NONE', 'UNAVL']);

function normalizePayload(payload: string) {
  const codes = `${AAMVA_ELEMENT_IDS.join('|')}|Z[A-Z]{2}`;
  return payload.replace(new RegExp(`(${codes})`, 'g'), '\n$1');
}

function fieldsFromPayload(payload: string) {
  const fields = new Map<string, string>();
  const pattern = new RegExp(
    String.raw`(?:^|[\n\r\u001e])(${FIELD_CODES.join('|')})([^\n\r\u001e]*)`,
    'g',
  );

  for (const match of payload.matchAll(pattern)) {
    const code = match[1];
    const value = match[2]?.trim();
    if (code && value && !fields.has(code)) {
      fields.set(code, value);
    }
  }

  return fields;
}

function displayName(value: string) {
  return value
    .toLowerCase()
    .replace(/(^|[\s'-])\S/g, (character) => character.toUpperCase());
}

function isAbsent(value: string | undefined) {
  if (!value) {
    return true;
  }

  return ABSENT_MARKERS.has(value.trim().toUpperCase());
}

function givenNameParts(fields: Map<string, string>) {
  const given = fields.get('DAC') ?? fields.get('DCT');
  if (!given || isAbsent(given)) {
    return undefined;
  }

  return given.trim().split(/\s+/);
}

function firstNameFromFields(fields: Map<string, string>) {
  return givenNameParts(fields)?.[0];
}

function middleNameFromFields(fields: Map<string, string>) {
  const dedicated = fields.get('DAD');
  if (dedicated && !isAbsent(dedicated)) {
    return dedicated;
  }

  const remainder = givenNameParts(fields)?.slice(1).join(' ');
  if (!remainder || isAbsent(remainder)) {
    return undefined;
  }

  return remainder;
}

function lastNameFromFields(fields: Map<string, string>) {
  const family = fields.get('DCS') ?? fields.get('DAB');
  if (!family || isAbsent(family)) {
    return undefined;
  }

  return family;
}

function licenceIdFromFields(fields: Map<string, string>) {
  const licenceId = fields.get('DAQ');
  if (!licenceId || isAbsent(licenceId)) {
    return undefined;
  }

  return licenceId;
}

function isUnitedStates(fields: Map<string, string>) {
  const country = fields.get('DCG')?.toUpperCase();
  if (!country) {
    return true;
  }
  return country === 'USA' || country === 'US';
}

function isValidDate(year: number, month: number, day: number) {
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

function isoDate(year: number, month: number, day: number) {
  const paddedMonth = String(month).padStart(2, '0');
  const paddedDay = String(day).padStart(2, '0');
  return `${year}-${paddedMonth}-${paddedDay}`;
}

function dateOfBirthFromFields(fields: Map<string, string>) {
  const raw = fields.get('DBB');
  if (!raw || !/^\d{8}$/.test(raw)) {
    return undefined;
  }

  const monthDayYear = {
    month: Number(raw.slice(0, 2)),
    day: Number(raw.slice(2, 4)),
    year: Number(raw.slice(4, 8)),
  };
  if (isValidDate(monthDayYear.year, monthDayYear.month, monthDayYear.day)) {
    return isoDate(monthDayYear.year, monthDayYear.month, monthDayYear.day);
  }

  const yearMonthDay = {
    year: Number(raw.slice(0, 4)),
    month: Number(raw.slice(4, 6)),
    day: Number(raw.slice(6, 8)),
  };
  if (isValidDate(yearMonthDay.year, yearMonthDay.month, yearMonthDay.day)) {
    return isoDate(yearMonthDay.year, yearMonthDay.month, yearMonthDay.day);
  }

  return undefined;
}

/**
 * Reads identity fields from a US AAMVA driving-licence PDF417 payload.
 * Returns undefined when the payload is not a readable US licence.
 */
export function parseUsDrivingLicenceName(
  payload: string,
): UsDrivingLicenceIdentity | undefined {
  if (!payload.includes('ANSI ')) {
    return undefined;
  }

  const fields = fieldsFromPayload(normalizePayload(payload));
  if (!isUnitedStates(fields)) {
    return undefined;
  }

  const firstName = firstNameFromFields(fields);
  const lastName = lastNameFromFields(fields);
  const dateOfBirth = dateOfBirthFromFields(fields);
  const licenceId = licenceIdFromFields(fields);
  if (!firstName || !lastName || !dateOfBirth || !licenceId) {
    return undefined;
  }

  const middleName = middleNameFromFields(fields);

  return {
    firstName: displayName(firstName),
    ...(middleName ? { middleName: displayName(middleName) } : {}),
    lastName: displayName(lastName),
    dateOfBirth,
    licenceId,
  };
}
