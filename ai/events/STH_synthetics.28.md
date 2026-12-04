# The Impossible Box

- **Type:** Event
- **ID:** `STH_synthetics.28`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.28](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Impossible Box (text key `STH_synthetics.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Our diplomatic standing with the Romulan Star Empire leaves a lot to be desired and the borders are currently firmly shut. We must secure access to the Borg Artifact for \[la_sirena_crew_leader.GetName\] and the La Sirena crew. It is unlikely that they will make it easy for us, but with high stakes we must make every effort to reach an agreement with the Romulan Star Empire via one of our envoys.

## Options (1)

1. Contact the Romulans.

## Option 1 of 1: Contact the Romulans.

Button text key: `STH_synthetics.28.a`

### Effects

- Trigger event [STH_synthetics.29](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) after 5 days (random delay up to 5 days)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)

## Triggered By (1)

Events that fire this event:

- [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`)
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`) <- **this event**
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
