# PII sealing, return-visitor tokens, and rotation

Status: Deferred past the MVP

This document records architecture discussion. The MVP does not require encryption, cryptographic hashes of driving-licence data, email, or phone number. See [docs/mvp.md](../mvp.md), `docs/architecture/README.md`, and `docs/architecture/open-questions.md`.

## 1. PII at rest

Owner intent under consideration:

- Sensitive PII is encrypted at rest.
- The application does not hold the private key required to decrypt.
- That private key lives offline.
- Ordinary operation does not decrypt this data.
- Decrypt is for incident investigation, such as who was at the range at a given time.
- Retrieval requires the key to be provided during lookup.

If this intent is adopted, sealing uses public-key or hybrid encryption. The running application can seal. Opening requires the offline private key as a lookup argument. The kiosk composition root stays encrypt-only. Incident decrypt is a separate driving path.

Plaintext from the live visit may exist in memory for the current check-in, then be discarded.

## 2. Return-visitor recognition

The owner proposed recognising a return visitor with a hash of the information returned from the scan.

A stored token can answer return-visit lookup without storing the scan. A plain hash of licence data is guessable, so the discussion moved to HMAC with a pepper the application holds. The pepper is a different secret from the offline decrypt key.

Still open: whether the token is taken from the raw scan payload, or from a canonical identity parsed from the scan. That choice depends on what “return visitor” means. See [open-questions.md](open-questions.md).

Normalise before hashing. Store the pepper version beside the token.

## 3. Rotation

The encryption key and the pepper must both be rotatable.

Encryption-key rotation:

- New records seal with the new public key and record the key version.
- Old ciphertext keeps its version.
- Incident lookup accepts the private keys for the versions in the result.
- Old private keys stay offline while matching ciphertext remains.
- Resealing old records is a deliberate ceremony that requires the old private key.

Pepper rotation:

- Lookup computes tokens with the current pepper and any still-accepted previous peppers.
- A match on an old pepper is rewritten to the current pepper on the next live scan.
- Dormant tokens remain until those visitors return, or until an offline rehash is run.
- Keep an old pepper while return-visit matching still needs it.

The two secrets rotate independently. Records carry both version fields.

## 4. Candidate primitives, if adopted

- `PiiSealer` / `PiiOpener`
- Identity token and `PepperRing`
- Key-version and pepper-version values
- Guest index and visit log ports
