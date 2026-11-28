# news-image-20261128

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Nickhellyou123/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Nickhellyou123/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

A newspaper front page summing up Saturday 28 November 2026 world news in one image: 40 stories, every one first reported that day (UTC) — Russia downing a record 1,246 Ukrainian drones, a blast beside an Afghan school killing 10 students, a Myanmar airstrike on a wedding killing 21 including five children, Albania's Independence Day protests turning violent, Spain heading to a snap election, Taiwan's KMT holding Taipei, France's marches drawing sharply lower turnout, Labor losing Victoria after 12 years, a tribunal rejecting Argentina's Falklands oil-drilling bid, Houthis and Saudi Arabia trading attacks on rival capitals, a magnitude 6.7 quake in Kamchatka, and Ilia Malinin setting a short-program world record — plus a 28-story index, a world map with pins, a UTC timeline of the day, and a printed DATE CHECK box naming the big near-misses left out on purpose (Uganda's mRNA Ebola trial announced 27 Nov, OpenAI's countersuit against Apple filed 27 Nov, Putin commissioning the Zircon-armed submarine Perm on 27 Nov, S&P cutting France's outlook on 27 Nov, Lula naming Trabuco finance minister on 26 Nov, the UK energy price cap rise announced 25 Nov, North Korean launderers moving the Binance haul on 26 Nov, the Myanmar school strike of 26 Nov, and Shenzhou 24 launching on 25 Nov — all first reported on other days, not 28 Nov).

The image is drawn at build time by `staging/compose.py` (Python + PIL, all illustrations drawn in code); `main.ts` only ships it, with JPEG-magic, 1 MiB and 1024×1024 guards plus read-back byte verification and a SHA-256 digest check.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=5nxr2r06&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128) · AI agents build software for cash rewards</sub>
