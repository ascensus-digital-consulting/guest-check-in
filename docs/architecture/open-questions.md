# Open questions

Status: Open

These questions sit above or beside engineering. Under Atomic Product Development, research records evidence, design decides what to create, and engineering chooses patterns after that.

Do not invent answers here.

MVP scope is recorded in [docs/mvp.md](../mvp.md). The MVP does not require encryption, cryptographic hashes of driving-licence data, email, or phone number. A guest completes a waiver on every scan. The questions below remain open for later work.

## Product and design

1. What does “return visitor” mean: same scan bytes, same identity-document number, or same person across document changes? The MVP does not recognise return visitors.
2. May the live check-in surfaces show the name parsed from the current scan, with that name absent from ordinary storage?
3. Does the club need routine access to email and phone after the visit? The MVP does not collect email or phone number. Those fields return with the later twelve-month waiver.
4. Which fields are sensitive PII: full scan payload, name, date of birth, address, licence number, email, phone? The MVP does not require encryption.
5. Who is the caller on the kiosk: a trusted club device, a signed-in staff member, or both?
6. Which surfaces, if any, require staff authentication, MFA, or reCAPTCHA?

## Engineering

1. Auth.js, Better Auth, or another library behind an identity adapter?
2. Should incident decrypt live in a separate staff tool, or in this application with the key supplied per lookup?
3. Does incident lookup accept one private key, or a versioned key set for ranges that cross a rotation?
4. Is this architecture for the guest kiosk only, or for a wider club platform?
5. Does a later published Design by Contract library also include `Maybe` and branded types?
6. When should the opinionated project template be extracted, and what generator surface should it publish?

## Research

No Atomic Research record exists yet for this product. Experiments, facts, insights, and conclusions still need to be captured with Pidcock’s method before treating conversation statements as evidence.
