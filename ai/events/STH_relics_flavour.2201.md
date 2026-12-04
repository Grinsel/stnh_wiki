# Gravimetric disturbances getting severe!

- **Type:** Event
- **ID:** `STH_relics_flavour.2201`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2201](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Gravimetric disturbances getting severe! (text key `STH_relics_flavour.2201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_research1` ([image](https://www.stnewhorizons.org/pictures/research1.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Our research station conducting experiments with the crystalline jewel relic reports ever-increasing gravimetric disturbances in both intensity and strength emanating from the jewel after each time it is studied. An increasing power drain from the research station's reactors is also observed together with the gravimetric disturbances making the situation ever more unpredictable.

Recently the situation has gotten so bad that the structural integrity of the research station is starting to fail under all the stress. However, the telemetry we get from the station is something we have never seen before. What should we do?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
  - Set ship flag *"r_crystalline_jewel_study_location"*

## Options (2)

1. Continue the experiments.
2. Get rid of the jewel.

## Option 1 of 2: Continue the experiments.

Button text key: `STH_relics_flavour.2201.a`

### Effects

- Trigger event [STH_relics_flavour.2202](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) after 10 days

### Triggers events

- [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`)

## Option 2 of 2: Get rid of the jewel.

Button text key: `STH_relics_flavour.2202.b`

### Effects

- Trigger event [STH_relics_flavour.2203](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) after 10 days

### Triggers events

- [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`)

## Triggered By (1)

Events that fire this event:

- [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`) - from option 1
- [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md)
- depth 1: [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`) <- **this event**
- depth 2: [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`)
- depth 2: [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`)

## Flags set by this event

`r_crystalline_jewel_study_location`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
