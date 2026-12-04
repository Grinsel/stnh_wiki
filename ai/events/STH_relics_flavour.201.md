# Doomsday Machine Fragment

- **Type:** Event
- **ID:** `STH_relics_flavour.201`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.201](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Doomsday Machine Fragment (text key `STH_relics_flavour.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_2` ([image](https://www.stnewhorizons.org/pictures/doomsday2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The destruction of the mighty planet destroying device left chunks of salvageable but inert material for further experimentation. Our study of the ancient hull material found within the Doomsday Machine has allowed our scientists to glean some insights into its history.

Firstly, based on the relative trajectory and course of the Doomsday Machine, we can presume it came from outside the galaxy.

Secondly, the hull is pure neutronium, a material we have only observed deep within certain stars and the manufacture of which is far beyond our current understanding.

Finally the testing of weapons fire against the neutronium hull chunk has provided us with valuable feedback on how weapons react to nigh invulnerable materials.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
    - Trigger event [STH_relics_flavour.204](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) after 30 days (random delay up to 10 days)
  - **70:**

## Options (1)

1. Excellent. Distribute the research.

## Option 1 of 1: Excellent. Distribute the research.

Button text key: `STH_relics_flavour.201.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"doomsdayfrag1"*
- **Randomly choose one of:**
  - **5:**
    - **The owner:**
      - **Small Scaling Research Reward:**
        - Research Type: Physics Research
  - **5:**
    - **The owner:**
      - **Small Scaling Research Reward:**
        - Research Type: Society Research
  - **5:**
    - **The owner:**
      - **Small Scaling Research Reward:**
        - Research Type: Engineering Research

### Flags set

`doomsdayfrag1`

## Triggered By (1)

Events that fire this event:

- [`STH_relics_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Doomsday fragment destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) (`STH_relics_flavour.204`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_relics_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.200.md)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.201.md) (`STH_relics_flavour.201`) <- **this event**
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md) (`STH_relics_flavour.202`)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md) (`STH_relics_flavour.203`)
- depth 2: [Doomsday fragment destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) (`STH_relics_flavour.204`)

## Flags set by this event

`doomsdayfrag1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
