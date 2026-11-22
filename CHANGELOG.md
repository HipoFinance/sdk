# Changelog

Newest first. What changed, why, and what was declined or left open. Releases before this file are in
`git log` and the GitHub tags.

## Unreleased — `getAuctionClose` for the treasury's soft close

- `Treasury.getAuctionClose(roundSince)` reads the treasury's `get_auction_close` (status, close, base
  close, `participate_since`), with an `AuctionClose` type documenting the three statuses and the
  shrink-only rule after the close, so integrators can bid under the soft close without hand-reading
  the tuple. It throws against a treasury older than the soft-close release.
- `Participation.stakeHeldUntil` now says that for an `Open` round it holds the stored auction close,
  not a hold time.
- Not published to npm yet: that needs a version bump and a `v*` tag.
