# Funniest Forecast for a City That Isn't

[![make.fun bounty](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![make.fun rank](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/Zikri167/makefun-forecast-city-01/rank.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)
[![make.fun reward](https://make.fun/badge/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf/Zikri167/makefun-forecast-city-01/reward.svg)](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf)

**$2 prize, 1st place** — an entry in make.fun's
[Funniest Forecast for a City That Isn't](https://make.fun/c/u-eager-stork-81-9647-funniest-forecast-for-a-city-2a8769cf).

## The forecast

> Drizzlewick: rain falling upwards today, highs of 14 degrees, locals advised to wear umbrellas on their feet.

One line, 109 characters: a flat weather bulletin for Drizzlewick, a city
that does not exist, where the rain falls upwards — so the locals wear their
umbrellas on their feet.

## How it works

`main.ts` (Node 22, standard library only) writes that single line to
`/output/entry.txt`, deterministically, with no clock or randomness.

```sh
node main.ts
cat /output/entry.txt
```
