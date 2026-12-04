import { Address } from '@ton/core'

export const treasuryAddresses = new Map<string, Address>([
    ['mainnet', Address.parse('EQCLyZHP4Xe8fpchQz76O-_RmUhaVc_9BAoGyJrwJrcbz2eZ')],
    ['testnet', Address.parse('kQAlDMBKCT8WJ4nwdwNRp0lvKMP4vUnHYspFPhEnyR36cg44')],
])

export const opDepositCoins = 0x3d3761a6
export const opUnstakeTokens = 0x595f07bc

// Thrown by the treasury when a deposit is too small to mint at least one
// token nano-unit at the deposit price. See minimumDepositAmount in Helpers.
export const errDepositTooSmall = 110

// Thrown by the treasury on a deposit while a round's loans are being decided,
// about 0 to 3 seconds once per round. A bounceable deposit comes back. See the
// deciding flag of Treasury.getPendingTake.
export const errDecidingLoans = 111

// Thrown by the treasury's request_loan when the seat fee the request states (an optional field after
// max_stake, absent read as 0) is not the fee it would store: get_treasury_state's seat_fee for a new bid
// or a revision before the close, the request's own snapshot (LoanRequest.seatFee) for a shrink after it.
// From the treasury's seat fee release on. A bounceable request comes back.
export const errSeatFeeMismatch = 112

// Thrown by the treasury's set_seat_fee when the governor changes the fee while a normal bid can still
// land for the round open for bids. From the seat fee release on.
export const errSeatFeeChangeWindow = 113

// Recommended gas prepayments. They are intentionally above the current dynamic
// fees returned by Treasury.getTreasuryFees — the unused remainder is returned
// as gas excess, so overpaying here only adds a safety margin against gas-price
// rises. Use getTreasuryFees for the exact current values.
export const feeStake = 100000000n
export const feeUnstake = 100000000n

export const minimumTonBalanceReserve = 200000000n
