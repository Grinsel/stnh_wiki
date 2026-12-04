# Our leader awakens

- **Type:** Event
- **ID:** `STH_shades_of_grey.6`
- **Listed in:** [Events > STH_shades_of_grey](https://www.stnewhorizons.org/ai/events/groups/sth-shades-of-grey.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.6](https://www.stnewhorizons.org/events.html?namespace=STH_shades_of_grey&selectedEvent=STH_shades_of_grey.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_shades_of_grey` (faction: generic, category: anomaly, 9 events)
- **Title:** Our leader awakens (text key `STH_shades_of_grey.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_secondChances2` ([image](https://www.stnewhorizons.org/pictures/secondChances2.webp))
- **Source file:** `STH_anomaly_shades_of_grey.txt`

## Description

Even though no cordrazine was sent to the ship, almost miraculously \[Root.GetLeaderName\] has awoken after being in coma and in critical condition for several days. Further more when the medical personnel do a check up it seems that the organism trying to invade the nervous system has died. The medical personnel can only speculate on what saved \[Root.GetLeaderName\]. Perhaps it was the immune system fighting back or perhaps \[Root.GetLeaderName\] was just somehow incompatible with the organism. However most other member of the landing party weren\`t as lucky with most of them now dead.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"shades_of_grey_leader"*
- **The fleet:**
  - Set Event Locked: **no**

## Options (1)

1. Incredible.

## Option 1 of 1: Incredible.

Button text key: `STH_shades_of_grey.6.a`

### Effects

- **The leader:**
  - Gain trait: **Resilient**

## Triggered By (1)

Events that fire this event:

- [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.1.md) (`STH_shades_of_grey.1`)
- depth 1: [`STH_shades_of_grey.2`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.2.md)
- depth 1: [`STH_shades_of_grey.5`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.5.md)
- depth 1: [Several Members of the survey team fall ill](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.8.md) (`STH_shades_of_grey.8`)
- depth 2: [Members of the survey team recovering](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.3.md) (`STH_shades_of_grey.3`)
- depth 2: [We ran out of time](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.4.md) (`STH_shades_of_grey.4`)
- depth 2: [Our leader awakens](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.6.md) (`STH_shades_of_grey.6`) <- **this event**
- depth 2: [Most members of the survey team lost](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.7.md) (`STH_shades_of_grey.7`)
- depth 2: [`STH_shades_of_grey.9`](https://www.stnewhorizons.org/ai/events/STH_shades_of_grey.9.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
