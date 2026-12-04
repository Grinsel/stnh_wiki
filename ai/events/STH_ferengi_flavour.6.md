# Spin The Wheel!

- **Type:** Event
- **ID:** `STH_ferengi_flavour.6`
- **Listed in:** [Events > STH_ferengi_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.6](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_flavour` (faction: ferengi, category: misc, 13 events)
- **Title:** Spin The Wheel! (text key `STH_ferengi_flavour.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_ferengiDaboWheel` ([image](https://www.stnewhorizons.org/pictures/ferengiDaboWheel.webp))
- **Source file:** `STH_ferengi_flavour_events.txt`

## Description

\[Root.GetRulerName\] watches the Dabo wheel as it spins, each layer rotating separately and the colours mixing together. Three Dabo girls surround the \[Root.GetRulerTitle\], dancing and flirting, though \[ruler.GetName\]'s attention is solely on the wheel.

The first spinner comes in and locks into place.

'Yes!' \[ruler.GetName\] exclaims.

The second spinner slows and clicks to a halt...

'Hmm, could be better...'

Finally, the last spinner slams down into place...

## Options (2)

1. Dabo. That's enough for one night.
2. Dabo. Another spin?

## Option 1 of 2: Dabo. That's enough for one night.

Button text key: `STH_ferengi_flavour.6.a`

### Effects

- Gain Influence +10, Energy Credits +225

## Option 2 of 2: Dabo. Another spin?

Button text key: `STH_ferengi_flavour.6.b`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 99

### Effects

- Gain Influence +10, Energy Credits +225
- ***Behind the scenes:***
  - Trigger event [STH_ferengi_flavour.11](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md) (`STH_ferengi_flavour.11`)

## Triggered By (2)

Events that fire this event:

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.1.md) (`STH_ferengi_flavour.1`) - via option 3 "Veridian Vortex!", option 4 "Black Hole!"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md) (`STH_ferengi_flavour.11`) - via option 3 "Veridian Vortex!", option 4 "Black Hole!"

## Triggers (1)

Events this event fires:

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md) (`STH_ferengi_flavour.11`) - from option 2

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.1.md) (`STH_ferengi_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.1.md) (`STH_ferengi_flavour.1`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md) (`STH_ferengi_flavour.10`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`) <- **this event**
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md) (`STH_ferengi_flavour.8`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md) (`STH_ferengi_flavour.9`)
- depth 2: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md) (`STH_ferengi_flavour.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
