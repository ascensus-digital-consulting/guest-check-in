export type UsDrivingLicenceName = {
  firstName: string;
  lastName: string;
};

const FIELD_CODES = ['DAC', 'DAD', 'DCT', 'DCS', 'DAB', 'DAA', 'DCG'] as const;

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

function firstNameFromFields(fields: Map<string, string>) {
  const given = fields.get('DAC') ?? fields.get('DCT');
  if (!given) {
    return undefined;
  }
  return given.split(/\s+/)[0];
}

function lastNameFromFields(fields: Map<string, string>) {
  return fields.get('DCS') ?? fields.get('DAB');
}

function isUnitedStates(fields: Map<string, string>) {
  const country = fields.get('DCG')?.toUpperCase();
  if (!country) {
    return true;
  }
  return country === 'USA' || country === 'US';
}

export type UsDrivingLicenceParseReason =
  | 'readable'
  | 'missing-ansi-header'
  | 'non-us-country'
  | 'missing-first-name'
  | 'missing-last-name';

export type UsDrivingLicenceParseDiagnosis = {
  payloadLength: number;
  hasAnsiHeader: boolean;
  hasAnsiHeaderIgnoreCase: boolean;
  lineBreakCount: number;
  foundFieldCodes: string[];
  countryPresent: boolean;
  isUnitedStates: boolean;
  hasFirstName: boolean;
  hasLastName: boolean;
  reason: UsDrivingLicenceParseReason;
  name?: UsDrivingLicenceName;
};

function lineBreakCount(payload: string) {
  const withRecordSeparatorsAsNewlines = payload.replaceAll(
    String.fromCodePoint(0x1e),
    '\n',
  );
  return withRecordSeparatorsAsNewlines.split(/[\n\r]/).length - 1;
}

/**
 * Reports why a payload did or did not yield a US licence name.
 * Facts stay operational: lengths, flags, and field codes. No payload or name values.
 */
export function diagnoseUsDrivingLicencePayload(
  payload: string,
): UsDrivingLicenceParseDiagnosis {
  const hasAnsiHeader = payload.includes('ANSI ');
  const hasAnsiHeaderIgnoreCase = payload.toUpperCase().includes('ANSI ');
  const fields = hasAnsiHeader
    ? fieldsFromPayload(normalizePayload(payload))
    : new Map<string, string>();
  const firstName = firstNameFromFields(fields);
  const lastName = lastNameFromFields(fields);
  const unitedStates = isUnitedStates(fields);
  const foundFieldCodes = [...fields.keys()].sort((left, right) =>
    left.localeCompare(right),
  );

  let reason: UsDrivingLicenceParseReason = 'readable';
  if (!hasAnsiHeader) {
    reason = 'missing-ansi-header';
  } else if (!unitedStates) {
    reason = 'non-us-country';
  } else if (!firstName) {
    reason = 'missing-first-name';
  } else if (!lastName) {
    reason = 'missing-last-name';
  }

  const diagnosis: UsDrivingLicenceParseDiagnosis = {
    payloadLength: payload.length,
    hasAnsiHeader,
    hasAnsiHeaderIgnoreCase,
    lineBreakCount: lineBreakCount(payload),
    foundFieldCodes,
    countryPresent: fields.has('DCG'),
    isUnitedStates: unitedStates,
    hasFirstName: Boolean(firstName),
    hasLastName: Boolean(lastName),
    reason,
  };

  if (reason === 'readable' && firstName && lastName) {
    diagnosis.name = {
      firstName: displayName(firstName),
      lastName: displayName(lastName),
    };
  }

  return diagnosis;
}

/**
 * Reads first and last name from a US AAMVA driving-licence PDF417 payload.
 * Returns undefined when the payload is not a readable US licence.
 */
export function parseUsDrivingLicenceName(
  payload: string,
): UsDrivingLicenceName | undefined {
  return diagnoseUsDrivingLicencePayload(payload).name;
}

export function guestDisplayName(name: UsDrivingLicenceName) {
  return `${name.firstName} ${name.lastName}`;
}
