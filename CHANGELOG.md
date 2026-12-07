# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.5.0](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.4.0...0.5.0)

### Changed

- All Graph calls moved to v26.0 (from v21.0). This covers Send Text, Send Media, Send Template, Mark as Read and Send Raw Payload.

## [0.4.0](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.3.1...0.4.0)

### Added

- The recipient field of Send Text, Send Template and Send Media accepts a business-scoped user ID (BSUID), for example `CO.1457017359205656`. It is sent in `recipient` instead of `to`.
- Plain-language error for WhatsApp error 131062.

### Fixed

- A BSUID in the recipient field no longer fails with "is not a valid phone number".
- Send Raw Payload moves a BSUID from `to` to `recipient`.

## [0.3.1](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.3.0...0.3.1)

### Merged

- Feat/bsuid recipient [`#17`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/17)

## [0.3.0](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.2.4...0.3.0) - 2026-11-06

### Merged

- Add AutomiQ-native resources and Download Media. [`#16`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/16)

## [0.2.4](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.2.3...0.2.4) - 2026-11-04

### Merged

- test: guard the short action names [`#15`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/15)

### Commits

- Sync package-lock.json with package.json [`eff8492`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/eff84929909dbe7ca3e189b05c005388a7fd88b2)
- Move optional fields into Options collections and remove trigger setup notice [`78365d9`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/78365d9076c4ddce711e9c83e82219d1eada0cd0)
- docs: changelog for 0.2.3 [`9d36fed`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/9d36fed41b19af91fd904e9181e59c4f5926a609)
- Move optional fields into Options collections and remove trigger setup notice [`98aca87`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/98aca8784d26fd4ea8baf8cf23d082abc7fd023e)
- fix: revert version number to 0.2.3 in package.json [`2f4837e`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/2f4837e6804d39db9b58929e9bf9681d37175da1)

## [0.2.3](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.2.2...0.2.3) - 2026-10-26

### Merged

- fix: live-test fixes for 0.2.3 [`#14`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/14)

### Commits

- docs: changelog for 0.2.2 [`5b12483`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/5b124833972e3a856fddc58293941b7faf1ad115)

## [0.2.2](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.2.1...0.2.2) - 2026-10-26

### Merged

- fix: pre-verification fixes for n8n review [`#13`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/13)
- ci: update checkout and setup-node to v7 (Node 24) [`#12`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/12)

## [0.2.1](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.2.0...0.2.1) - 2026-10-24

### Merged

- docs: debugging with the portal Test webhook URL [`#11`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/11)

## [0.2.0](https://github.com/MychelGarzon/n8n-nodes-automiq/compare/0.1.1...0.2.0) - 2026-10-23

### Merged

- docs: full README for the 0.2.0 release [`#10`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/10)
- fix: clearer recipient errors for empty values and Fixed-mode expressions; add recipient_user_id to status events [`#9`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/9)
- feat: AutomiQ for WhatsApp Trigger with in-node signature verification, flat events and duplicate filter [`#8`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/8)
- feat: Send Template operation with approved template dropdown and body parameters [`#7`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/7)
- feat: Send Media operation for images, documents, audio and video by URL or media ID [`#6`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/6)
- feat: Mark as Read operation with optional typing indicator [`#5`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/5)
- feat: Send Text operation with phone number dropdown and clear WhatsApp errors [`#4`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/4)
- feat: add AutomiQ API credential with live test and clear 401/403 messages [`#3`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/3)
- test: add jest, run tests in CI, add SonarCloud badge [`#2`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/2)
- ci: install dependencies with --ignore-scripts [`#1`](https://github.com/MychelGarzon/n8n-nodes-automiq/pull/1)

## 0.1.1 - 2026-10-23

### Commits

- chore: scaffold @automiq/n8n-nodes-automiq with AutomiQ node skeleton [`90859e9`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/90859e9fd0819fbc7099891493d4aff83944a2f5)
- chore: exclude tsbuildinfo and tests from the published package [`679ab32`](https://github.com/MychelGarzon/n8n-nodes-automiq/commit/679ab32784c398a51b761b44fc0d046a9dc99d59)
