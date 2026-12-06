# Axiom Cloud Sync Security Specification (Phase 0)

## 1. Data Invariants
1. **Strict Ownership**: A user profile (`/users/{userId}`), saved PDF study deck (`/users/{userId}/decks/{deckId}`), and study progress record (`/users/{userId}/progress/{deckId}`) can ONLY be read, listed, created, updated, or deleted by the authenticated, email-verified user whose `request.auth.uid === userId`.
2. **Relational Parent Sync**: Subcollection documents under `/users/{userId}/decks/{deckId}` and `/users/{userId}/progress/{deckId}` require the parent `/users/{userId}` document to exist.
3. **Immutable Ownership & Identity**: `uid`, `id`, `deckId`, `ownerId`, and `createdAt` can never be changed after document creation.
4. **Server Timestamp Integrity**: `createdAt` must equal `request.time` on creation, and `updatedAt` must equal `request.time` on creation and every update.
5. **Bounded Payloads**: All string lengths and array lengths (`pillars <= 5`, `concepts <= 20`, `flashcards <= 40`, `glossary <= 80`, `videos <= 15`, `dynamicDiagrams <= 10`, `lineByLineSections <= 40`, `understoodConceptIds <= 40`, `readLineSectionIds <= 50`) are strictly enforced to prevent resource exhaustion.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Be Rejected)
1. **Unauthenticated Read/Write**: Any operation with `request.auth == null`.
2. **Unverified Email Write**: Authenticated user with `request.auth.token.email_verified == false` attempting to create/update a profile, deck, or progress doc.
3. **Cross-Tenant User Spoofing**: User `alice` attempting to read or write `/users/bob/decks/deck-1`.
4. **OwnerId Forgery on Create**: User `alice` writing `/users/alice/decks/deck-1` with `ownerId: "bob"`.
5. **Shadow / Ghost Field Injection**: Creating or updating a deck with an unapproved field like `isAdmin: true` or `shadowRole: "super"`.
6. **Path ID Poisoning**: Using an invalid document ID with path-unsafe characters (`../admin`) or length > 128 chars.
7. **Timestamp Forgery**: Providing a backdated or future client `Date` for `createdAt` or `updatedAt` instead of `request.time`.
8. **Immutable Field Mutation**: Updating `ownerId`, `id`, or `createdAt` on an existing deck or progress record.
9. **Array Bombing**: Sending `concepts` with > 20 items or `understoodConceptIds` with > 40 items.
10. **Array Element Type Poisoning**: Sending `[123]` instead of `[map]` in `concepts` or `[true]` instead of `[string]` in `understoodConceptIds`.
11. **Oversized String Exhaustion**: Sending a 5,000-char `title` (max 240) or 10,000-char `bigPicture` (max 4000).
12. **Blanket User List Scraping**: Attempting `list` on `/users` collection to enumerate user emails/PII.
