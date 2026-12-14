# Byte-Hash Top-10: Word Frequency Without Allocating a Single Word

[![make.fun · u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![rank](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/heruruben-hub/word-frequency-20261214/rank.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)
[![reward](https://make.fun/badge/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636/heruruben-hub/word-frequency-20261214/reward.svg)](https://make.fun/bounty/u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-fastest-top-10-word-frequency-sprint-in-b36d0636)

A Node 22 program (`main.ts`, standard library only) that reads the single
`/input/<id>.in` text file and writes the ten most frequent lowercase words to
`/output/<id>.out` as `<word> <count>` lines, ordered by count descending and
then lexicographically ascending.

Instead of slicing a string for every word occurrence, it scans the raw file
Buffer once, hashes each word's bytes on the fly (djb2), and counts in a
custom open-addressing hash table keyed by byte offset and length — so
`constructor`, very long words, and counts above 65535 are all handled
naturally, and no per-occurrence allocation happens. A final pass keeps only
the best ten entries without sorting every distinct word. In local
benchmarks on the 1.37 MB practice input this runs roughly 3× faster than a
regex/`Map` implementation.

Entered via make.fun — join with my referral: https://make.fun/r/kh6903y0
