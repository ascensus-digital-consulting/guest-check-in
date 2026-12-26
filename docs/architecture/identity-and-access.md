# Identity and access

Status: Mixed. See each section.

This document records Atomic Engineering patterns. See `docs/architecture/README.md`.

## 1. Authentication library

Status: Open

The owner named Auth.js for authentication and authorization. The domain should depend on its own identity types, with the library living in an adapter.

Auth.js is in maintenance under the Better Auth team. New-project guidance from that project and from Next.js currently points to Better Auth. The library choice remains open. See [open-questions.md](open-questions.md).

## 2. Authentication pipeline

Status: Chosen direction

A fixed sequence at the driving edge:

1. Identify the caller
2. Authenticate
3. Challenge MFA when required
4. Load roles and compose the permission policy
5. Authorize the use case
6. Run the use case
7. Audit the outcome

Each step has a typed result. Failure stops the pipeline. The use case receives an already-authorized principal.

Next.js Proxy may do a cheap redirect. Session, MFA, and permission checks belong in the server action, route handler, or data-access path.

## 3. RBAC

Status: Chosen direction

Roles are labels. Authorization checks permissions. A person may hold several roles. The permission policy is composed from those roles.

Use cases ask whether the policy allows a permission. They do not branch on role names.

## 4. TOTP MFA

Status: Chosen direction, surfaces still open

TOTP belongs on accounts that can see sensitive guest information. Enrolment, verification, backup codes, and recovery are auth-adapter concerns. The domain needs to know whether the current principal has satisfied the required assurance level.

Which surfaces require MFA is still a design question.

## 5. reCAPTCHA

Status: Chosen as a capability, placement still open

reCAPTCHA is an adapter behind a bot-challenge port. It fits public, unauthenticated forms. Which forms, if any, need it on this product is still open.

## 6. Candidate primitives

- Principal, session, and permission-policy types
- Authentication pipeline stages
- Bot-challenge port
- Auth-library adapter, once the library is chosen
