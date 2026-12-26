# Retro LCD watch faces

Simple 1990s-style LCD watch faces for the Amazfit Active 2 (Round, 466 × 466), each with an always-on display.
Unofficial hobby project, not affiliated with any watch brand. Not yet confirmed on a real watch.

![Preview](preview.png)

| Version | Shows | Install |
|---|---|---|
| Classic | Weekday, date, time, seconds | <img src="qr/classic.png" width="180"> |
| Steps | Classic + step count | <img src="qr/steps.png" width="180"> |
| Heart | Classic + heart rate | <img src="qr/heart.png" width="180"> |
| Battery | Classic + battery level | <img src="qr/battery.png" width="180"> |

## Round-window version

Inspired by the Amazfit Neo. Tap the upper part of the LCD to switch between steps, heart rate, calories and battery.

![Round-window preview](preview-neo-style.png)

<img src="qr/neo-style.png" width="180">

## Full-round version

The round-window face redrawn for a round screen. The ring around the icon shows progress. Tap the upper half to change the data.

![Full-round preview](preview-neo-round.png)

<img src="qr/neo-round.png" width="180">

## Full-round Pro version

Adds labels, dividers, status icons, a goal-reached runner and a richer always-on screen.

![Full-round Pro preview](preview-neo-round-pro.png)

<img src="qr/neo-round-pro.png" width="180">

## F-91W smart version

Fan-made for personal use. CASIO and F-91W are trademarks of Casio Computer Co., Ltd., which has no connection with this project.

![F-91W smart preview](preview-f91w-smart.png)

<img src="qr/f91w-smart.png" width="180">

## Install and build

To install: in the Zepp app, open Profile > your watch > Developer Mode > scan, then scan one code.

To build: run `npx @zeppos/zeus-cli build` in a folder under `source/`.

LCD digits: [DSEG](https://github.com/keshikan/DSEG) font, SIL Open Font License (see `DSEG-LICENSE.txt`).
Lettering: Inter, SIL Open Font License.
