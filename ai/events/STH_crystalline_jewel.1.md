# A Crystalline jewel is found

- **Type:** Event
- **ID:** `STH_crystalline_jewel.1`
- **Listed in:** [Events > STH_crystalline_jewel](https://www.stnewhorizons.org/ai/events/groups/sth-crystalline-jewel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.1](https://www.stnewhorizons.org/events.html?namespace=STH_crystalline_jewel&selectedEvent=STH_crystalline_jewel.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_crystalline_jewel` (faction: generic, category: anomaly, 5 events)
- **Title:** A Crystalline jewel is found (text key `STH_crystalline_jewel.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_crystalline_jewel` ([image](https://www.stnewhorizons.org/pictures/crystalline_jewel.webp))
- **Source file:** `STH_anomaly_crystalline_jevel.txt`

## Description

On the surface of the planet \[From.GetName\] The strange faint gravimetric readings lead the away team to a cave-like structure where they find a single crystalline jewel placed on a large flat stone base. No indications of the origin of this jewel are found from the planet's surface.

The jewel found seems to have a quartz-like structure, but its molecular density and refraction index measure much higher than on any quartz previously discovered.

The question now becomes what should we do with this find?

## Options (2)

1. Study it.
2. Sell it.

## Option 1 of 2: Study it.

Button text key: `STH_crystalline_jewel.1.a`

### Effects

- **The owner:**
  - Set country flag *"crystalline.jewel_first_use_block"*
  - Add Relic: Crystalline jewel

### Flags set

`crystalline.jewel_first_use_block`

## Option 2 of 2: Sell it.

Button text key: `STH_crystalline_jewel.1.b`

### Effects

- **The owner:**
  - Trigger event [STH_crystalline_jewel.2](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) after 30 days (random delay up to 5 days)

### Triggers events

- [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`)

## Triggers (1)

Events this event fires:

- [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A Crystalline jewel is found](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.1.md) (`STH_crystalline_jewel.1`) <- **this event**
- depth 1: [Relic auction](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.2.md) (`STH_crystalline_jewel.2`)
- depth 2: [The item draws significant interest](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.3.md) (`STH_crystalline_jewel.3`)
- depth 2: [There is some interest for the item](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.4.md) (`STH_crystalline_jewel.4`)
- depth 2: [The item doesn't seem to interest many buyers.](https://www.stnewhorizons.org/ai/events/STH_crystalline_jewel.5.md) (`STH_crystalline_jewel.5`)

## Flags set by this event

`crystalline.jewel_first_use_block`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
