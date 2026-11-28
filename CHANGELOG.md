# Changelog

Newest first. What changed, why, and what was declined or left open. Releases before this file are in
`git log` and the GitHub tags.

## 8.2.0 — 2026-11-28 — `getPendingTake` for the deposit price

- `Treasury.getPendingTake()` reads the treasury's `get_pending_take` (`pendingTake`, `deciding`). Since
  the 2026-11-28 release a deposit of `c` mints `floor(c * totalTokens / (totalCoins + pendingTake))`,
  and while `deciding` is true the treasury refuses deposits (exit code 111) and they bounce. It throws
  against an older treasury.
- `minimumDepositAmount(totalCoins, totalTokens, pendingTake = 0n)` takes the pending take as an optional
  third argument, so existing callers are unchanged; pass it to get the least deposit that mints one
  nano-hGRAM at the new price. No other helper converts a deposit to tokens.
- `errDecidingLoans = 111` beside `errDepositTooSmall`, for the deposit refused while loans are decided.

## 8.1.0 — 2026-11-23 — `getAuctionClose` for the treasury's soft close

- `Treasury.getAuctionClose(roundSince)` reads the treasury's `get_auction_close` (status, close, base
  close, `participate_since`), with an `AuctionClose` type documenting the three statuses and the
  shrink-only rule after the close, so integrators can bid under the soft close without hand-reading
  the tuple. It throws against a treasury older than the soft-close release.
- `Participation.stakeHeldUntil` now says that for an `Open` round it holds the stored auction close,
  not a hold time.
