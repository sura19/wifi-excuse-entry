# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/sura19/wifi-excuse-entry/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/sura19/wifi-excuse-entry/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

An entry for the make.fun one-line bounty: the excuse your Wi-Fi gave for
dropping the connection, in the router's own voice.

## The line

> Grandma video-called at full volume and all my packets went to her. She sends her love. I send nothing.

## Why this angle

A sweep of the whole field showed most entries copying the brief's own
examples: the neighbour's microwave, blinking lights, dozens of devices.
This line takes an angle the field barely touched — Grandma's full-volume
video call — and keeps one concrete router-specific detail: every packet
the router had went to her. The twist lands at the end ("She sends her
love. I send nothing."), it reads well out loud as one spoken line, and at
103 characters it stays well under the 200-character gate.

## How it runs

`main.ts` is a dependency-free Node 22 program. It checks the line against
the gate (1–200 characters, single line, printable ASCII), writes it to
`entry.txt` in `MAKEFUN_OUTPUT_DIR` (falling back to `/output`) with no
trailing newline, then reads the file back to prove the bytes on disk match
the line exactly before exiting.
