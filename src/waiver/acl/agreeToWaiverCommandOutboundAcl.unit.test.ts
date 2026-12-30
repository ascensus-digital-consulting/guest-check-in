import { ensuresNonEmptyString } from '@internal/branded-types';
import { describe, expect, it } from 'vitest';
import { agreeToWaiverCommandOutboundAcl } from './agreeToWaiverCommandOutboundAcl';

describe('agreeToWaiverCommandOutboundAcl', () => {
  it('translates a domain agreement into a store record with a combined name', () => {
    const agreedAt = new Date('2026-12-30T18:54:00.000Z');

    expect(
      agreeToWaiverCommandOutboundAcl({
        firstName: ensuresNonEmptyString('Ada'),
        lastName: ensuresNonEmptyString('Lovelace'),
        waiver: ensuresNonEmptyString('Club waiver text'),
        agreedAt,
      }),
    ).toEqual({
      name: 'Ada Lovelace',
      waiver: 'Club waiver text',
      agreedAt,
    });
  });
});
