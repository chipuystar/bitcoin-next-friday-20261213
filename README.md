# Bitcoin Next Friday: One Number, One Reason

Entry for the make.fun bounty [Bitcoin Next Friday: One Number, One Reason](https://make.fun/bounty/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c).

![make.fun bounty](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c.svg)
![rank](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/chipuystar/bitcoin-next-friday-20261213/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-bitcoin-next-friday-one-number-one-reason-3fd08e7c/chipuystar/bitcoin-next-friday-20261213/reward.svg)

## The call

> BTC $46,850 on Friday Dec 18: spot-ETF flows flipped to outflows after the Fed's Dec 9 hike, and thin year-end liquidity caps any relief bounce.

## Reference price

BTC was $47,641 (CoinGecko, +1.51% in 24h) and $47,600.37 (Coinbase spot)
when this call was written on 13 Dec 2026 at about 07:03 WIB (00:03 UTC).
Friday Dec 18, 2026 is the target date. The call sits below spot because
US spot Bitcoin ETF flows turned back to outflows on Thu-Fri after the
Federal Reserve's 9 Dec rate hike, and thin year-end liquidity tends to
cap relief bounces rather than extend them.

## Run

`node main.ts` validates the line (one exact dollar figure, dated Friday,
single line, 1-160 characters) and writes it to `/output/entry.txt`,
exiting non-zero if any check fails.
