# Doomsday Machine Fragment

- **Type:** Event
- **ID:** `STH_relics_flavour.203`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.203](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Doomsday Machine Fragment (text key `STH_relics_flavour.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_2` ([image](https://www.stnewhorizons.org/pictures/doomsday2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Ongoing research into the Doomsday Fragment is continuing to provide deep insights into the species that once constructed this devastating vessel. Every branch has it's theories, but here are the latest findings.

The Doomsday Machine definitely came from outside the Galactic Barrier, potentially arriving from the Andromeda Galaxy or more worryingly even further away. The scoring along the hull fragment suggests numerous sustained battles against anti-proton weaponry. The amount of neutronium within the hull almost guarantees a level of stellar engineering far beyond current technology.

The Doomsday Machines seem to require a large amount of material to replenish themselves, hence the destruction of entire worlds to power their internal factories. Theoretically the consumption of large vessels should be possible and would be of much more benefit than just raw material. Further research into the fragment will likely provide findings along the same path.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_relics_flavour.204](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) after 30 days (random delay up to 10 days)
  - **20:**

## Options (1)

1. Excellent. Distribute the research.

## Option 1 of 1: Excellent. Distribute the research.

Button text key: `STH_relics_flavour.203.a`

### Effects

- **Randomly choose one of:**
  - **5:**
    - **The owner:**
      - **Large Scaling Research Reward:**
        - Research Type: Physics Research
  - **5:**
    - **The owner:**
      - **Large Scaling Research Reward:**
        - Research Type: Society Research
  - **5:**
    - **The owner:**
      - **Large Scaling Research Reward:**
        - Research Type: Engineering Research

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
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.201.md) (`STH_relics_flavour.201`)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md) (`STH_relics_flavour.202`)
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md) (`STH_relics_flavour.203`) <- **this event**
- depth 2: [Doomsday fragment destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) (`STH_relics_flavour.204`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
