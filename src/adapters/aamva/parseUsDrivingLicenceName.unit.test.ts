import { describe, expect, it } from 'vitest';
import {
  CANADIAN_DRIVING_LICENCE_PAYLOAD,
  CONCATENATED_US_DRIVING_LICENCE_PAYLOAD,
  REALISTIC_US_DRIVING_LICENCE_PAYLOAD,
  US_DRIVING_LICENCE_PAYLOAD,
} from './usDrivingLicence.fixture';
import {
  guestDisplayName,
  parseUsDrivingLicenceName,
} from './parseUsDrivingLicenceName';

describe('parseUsDrivingLicenceName', () => {
  it('reads first and last name from a US licence payload', () => {
    expect(parseUsDrivingLicenceName(US_DRIVING_LICENCE_PAYLOAD)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
    });
  });

  it('reads a realistic AAMVA sample', () => {
    expect(
      parseUsDrivingLicenceName(REALISTIC_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({
      firstName: 'Michael',
      lastName: 'Sample',
    });
  });

  it('reads a payload that lost its line breaks', () => {
    expect(
      parseUsDrivingLicenceName(CONCATENATED_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({
      firstName: 'Michael',
      lastName: 'Sample',
    });
  });

  it('uses DCT and DAB when DAC and DCS are absent', () => {
    const payload = [
      'ANSI 636000090002DL00410278ZV03190008DL',
      'DABNGUYEN',
      'DCTLINH MAI',
      'DCGUSA',
    ].join('\n');

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Linh',
      lastName: 'Nguyen',
    });
  });

  it('accepts a US country code of US', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('DCGUSA', 'DCGUS');

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
    });
  });

  it('treats a missing country field as a US licence', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('\nDCGUSA', '');

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
    });
  });

  it('rejects a payload without an ANSI header', () => {
    expect(parseUsDrivingLicenceName('not a licence')).toBeUndefined();
  });

  it('rejects a non-US licence', () => {
    expect(
      parseUsDrivingLicenceName(CANADIAN_DRIVING_LICENCE_PAYLOAD),
    ).toBeUndefined();
  });

  it('rejects a US payload that is missing a last name', () => {
    const payload = [
      'ANSI 636000090002DL00410278ZV03190008DL',
      'DACJANE',
      'DCGUSA',
    ].join('\n');

    expect(parseUsDrivingLicenceName(payload)).toBeUndefined();
  });
});

describe('guestDisplayName', () => {
  it('joins first and last name', () => {
    expect(guestDisplayName({ firstName: 'Jane', lastName: 'Smith' })).toBe(
      'Jane Smith',
    );
  });
});
