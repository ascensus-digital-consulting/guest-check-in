import { Empty } from '@internal/empty';
import { describe, expect, it } from 'vitest';
import {
  CANADIAN_DRIVING_LICENCE_PAYLOAD,
  CONCATENATED_US_DRIVING_LICENCE_PAYLOAD,
  REALISTIC_US_DRIVING_LICENCE_PAYLOAD,
  US_DRIVING_LICENCE_PAYLOAD,
} from './usDrivingLicence.fixture';
import { parseUsDrivingLicenceName } from './parseUsDrivingLicence';

describe('parseUsDrivingLicenceName', () => {
  it('reads identity fields from a US licence payload', () => {
    expect(parseUsDrivingLicenceName(US_DRIVING_LICENCE_PAYLOAD)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1990-01-15',
      licenceId: 'D1234567',
    });
  });

  it('reads a realistic AAMVA sample, including middle name', () => {
    expect(
      parseUsDrivingLicenceName(REALISTIC_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({
      firstName: 'Michael',
      middleName: 'John',
      lastName: 'Sample',
      dateOfBirth: '1990-03-02',
      licenceId: 'T64235789',
    });
  });

  it('reads a payload that lost its line breaks', () => {
    expect(
      parseUsDrivingLicenceName(CONCATENATED_US_DRIVING_LICENCE_PAYLOAD),
    ).toEqual({
      firstName: 'Michael',
      middleName: 'John',
      lastName: 'Sample',
      dateOfBirth: '1990-03-02',
      licenceId: 'T64235789',
    });
  });

  it('uses DCT and DAB when DAC and DCS are absent', () => {
    const payload = [
      'ANSI 636000090002DL00410278ZV03190008DL',
      'DAQD1234567',
      'DABNGUYEN',
      'DCTLINH MAI',
      'DBB01151990',
      'DCGUSA',
    ].join('\n');

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Linh',
      middleName: 'Mai',
      lastName: 'Nguyen',
      dateOfBirth: '1990-01-15',
      licenceId: 'D1234567',
    });
  });

  it('accepts a US country code of US', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('DCGUSA', 'DCGUS');

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1990-01-15',
      licenceId: 'D1234567',
    });
  });

  it('treats a missing country field as a US licence', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('\nDCGUSA', Empty);

    expect(parseUsDrivingLicenceName(payload)).toEqual({
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1990-01-15',
      licenceId: 'D1234567',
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
      'DAQD1234567',
      'DACJANE',
      'DBB01151990',
      'DCGUSA',
    ].join('\n');

    expect(parseUsDrivingLicenceName(payload)).toBeUndefined();
  });

  it('rejects a US payload that is missing a date of birth', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('\nDBB01151990', Empty);

    expect(parseUsDrivingLicenceName(payload)).toBeUndefined();
  });

  it('rejects a US payload that is missing a licence ID', () => {
    const payload = US_DRIVING_LICENCE_PAYLOAD.replace('\nDAQD1234567', Empty);

    expect(parseUsDrivingLicenceName(payload)).toBeUndefined();
  });
});
