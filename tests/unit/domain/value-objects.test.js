const Email = require('../../../src/modules/core/domain/value-objects/Email');
const TimeRange = require('../../../src/modules/core/domain/value-objects/TimeRange');
const ValidationError = require('../../../src/modules/core/domain/errors/ValidationError');

describe('Domain value objects', () => {
  test('Email normalizes valid email', () => {
    const email = new Email(' Alex@Example.COM ');

    expect(email.toString()).toBe('alex@example.com');
  });

  test('Email rejects invalid value', () => {
    expect(() => new Email('bad-email')).toThrow(ValidationError);
  });

  test('TimeRange accepts future valid range', () => {
    const range = new TimeRange('2035-07-01T10:00:00.000Z', '2035-07-01T11:00:00.000Z');

    expect(range.startsAt).toBe('2035-07-01T10:00:00.000Z');
    expect(range.endsAt).toBe('2035-07-01T11:00:00.000Z');
  });

  test('TimeRange rejects start after end', () => {
    expect(() => new TimeRange(
      '2035-07-01T11:00:00.000Z',
      '2035-07-01T10:00:00.000Z',
    )).toThrow(ValidationError);
  });

  test('TimeRange checks overlaps', () => {
    const first = new TimeRange('2035-07-01T10:00:00.000Z', '2035-07-01T11:00:00.000Z');
    const second = new TimeRange('2035-07-01T10:30:00.000Z', '2035-07-01T11:30:00.000Z');

    expect(first.overlaps(second)).toBe(true);
  });
});
