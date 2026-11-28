import assert from 'node:assert/strict'
import test from 'node:test'
import { minimumDepositAmount } from './Helpers'

const C = 9001427299749280n
const T = 7464866380699083n
const P = 5234115948510n

const mints = (c: bigint, totalCoins: bigint, totalTokens: bigint, p: bigint) => (c * totalTokens) / (totalCoins + p)

void test('minimumDepositAmount without pendingTake is ceil(C / T)', () => {
    assert.equal(minimumDepositAmount(C, T), 2n)
    assert.equal(minimumDepositAmount(C, T, 0n), 2n)
    assert.equal(mints(1n, C, T, 0n), 0n)
    assert.equal(mints(2n, C, T, 0n), 1n)
})

void test('minimumDepositAmount with pendingTake is the least c that mints one', () => {
    const m = minimumDepositAmount(C, T, P)
    assert.equal(m, (C + P + T - 1n) / T)
    assert.ok(mints(m, C, T, P) >= 1n)
    assert.equal(mints(m - 1n, C, T, P), 0n)
})

void test('minimumDepositAmount edge cases', () => {
    assert.equal(minimumDepositAmount(10n, 10n), 1n)
    assert.equal(minimumDepositAmount(11n, 10n), 2n)
    assert.equal(minimumDepositAmount(10n, 10n, 1n), 2n)
    assert.equal(minimumDepositAmount(10n, 10n, 10n), 2n)
    assert.equal(minimumDepositAmount(10n, 10n, 11n), 3n)
    assert.equal(minimumDepositAmount(1n, 1n, 0n), 1n)
    // pendingTake that lands exactly on a multiple of T does not round up
    assert.equal(minimumDepositAmount(4n, 4n, 4n), 2n)
    for (const [c, t, p] of [[10n, 10n, 0n], [11n, 10n, 3n], [100n, 7n, 5n], [7n, 100n, 9n]]) {
        const m = minimumDepositAmount(c, t, p)
        assert.ok(mints(m, c, t, p) >= 1n)
        assert.equal(mints(m - 1n, c, t, p), 0n)
    }
})
