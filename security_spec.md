# Security Specification & Payload-First Verification

## Data Invariants
1. Public tactical catalog collections (`/publicCatalog`, `/publicMaps`, `/publicWeapons`, `/publicVehicles`, `/publicAttachments`, `/publicLockerItems`, `/publicRonLockerItems`) contain zero PII and are publicly readable (`allow get, list: if true;`) so all visitors on `https://intactics.ai.studio` receive live updates.
2. Only verified Superadmins (`isAdmin()`) may create, update, or delete any document in the global catalog collections.
3. Document IDs MUST match `^[a-zA-Z0-9_\\-]+$` and have length `<= 128` to prevent ID poisoning.
4. Every write MUST enforce `updatedAt == request.time` (server timestamp) and strict allowlisted keys (`hasOnly(...)` and `affectedKeys().hasOnly(...)`).
5. User-scoped data under `/artifacts/{artifactId}/users/{userId}/...` is strictly isolated to the owning verified user (`request.auth.uid == userId && isVerified()`).
6. `/admins/{userId}` can only be read by the owning authenticated user (`request.auth.uid == userId`), preventing admin UID enumeration, and cannot be self-created by non-admins.
7. Squad data (`/operatorLinks`, `/operators`, `/operatorFriends`, `/operatorInbox`, `/squads` with `/plans` and `/revisions`) needs a verified Google account with a claimed callsign. No e-mail address is stored there. One callsign per account, it cannot be taken over.
8. Members join a squad only with an invitation from the leader or a request the leader accepts. Plans and proposals are readable by members only, each member writes only the own plan, and only the receiver can approve a proposal.

## Dirty Dozen Adversarial Payloads (Expected: PERMISSION_DENIED)
1. Unauthenticated write to `/publicCatalog/config` (`request.auth == null`) -> DENIED.
2. Non-admin verified user writes to `/publicMaps/ron_gas` -> DENIED.
3. Unverified email spoofing (`email == 'franzmichaelb@gmail.com'`, `email_verified == false`) -> DENIED.
4. Self-elevation write to `/admins/{uid}` by non-admin -> DENIED.
5. Oversized `id` path variable (> 128 chars or invalid characters like `../../etc`) -> DENIED.
6. Client-forged `updatedAt` timestamp (not equal to `request.time`) -> DENIED.
7. Shadow field injection (`isAdmin: true` or `ghostField: 123`) on `/publicCatalog/config` -> DENIED (`hasOnly`).
8. Invalid type on `/publicMaps/{mapId}` (`name: 12345` instead of string) -> DENIED.
9. Oversized `dlcs` array (> 50 items) on `/publicCatalog/config` -> DENIED.
10. Unbounded string (> 10000 chars) in `situation` on `/publicMaps/{mapId}` -> DENIED.
11. Cross-user read/write on `/artifacts/{appId}/users/{otherUid}/progress/maps` -> DENIED.
12. `id` mismatch (`docId != data.id`) on `/publicWeapons/{weaponId}` -> DENIED.
