# MVP

Status: Chosen for the first delivery

This document records the owner's MVP scope for guest check-in. Later work may add the deferred items. See `docs/architecture/open-questions.md` for questions that remain open after the MVP.

## Required for the MVP

A guest completes a waiver on every scan. The MVP waiver agreement records:

- First name
- Last name
- Waiver text
- Agreement timestamp
- Confirmation that agreed is true

## Not required for the MVP

The MVP does not require:

- Encryption
- Cryptographic hashes of driving-licence data
- Email address
- Phone number
- The twelve-month waiver

Email, phone number, the twelve-month waiver, encryption, and return-visitor hashes remain later work. The `Email` and `PhoneNumber` branded types stay in `packages/branded-types` for that later work.

## Relationship to architecture

- Waiver agreement recording still follows [application-pipeline.md](architecture/application-pipeline.md) and [clock.md](architecture/clock.md).
- PII sealing and return-visitor tokens stay recorded in [pii-and-identity.md](architecture/pii-and-identity.md) as later options. The MVP does not adopt them.
