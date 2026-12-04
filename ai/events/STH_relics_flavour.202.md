# Doomsday Machine Fragment

- **Type:** Event
- **ID:** `STH_relics_flavour.202`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.202](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Doomsday Machine Fragment (text key `STH_relics_flavour.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_2` ([image](https://www.stnewhorizons.org/pictures/doomsday2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Further experimentation upon the Doomsday Fragment has provided deeper insights. Each branch has managed to discover new information about the machine.

Our sociologists and astrometrics teams have managed to calculate a path of destruction through the galaxy which has rendered worlds completely destroyed and wiping out numerous pre warp civilisations. Engineer teams have uncovered some manufacturing defects within the hull fragments, showing that this was created by beings just as fallible as ourselves. Finally the strength of the material is nigh invulnerable to our weapons fire, however it seems that this is the inner hull of the machine - with the outer hull being stripped away millenia in the past.

These findings are quite unsettling, as it seems larger and more powerful species once existed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **60:**
    - Trigger event [STH_relics_flavour.204](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) after 30 days (random delay up to 10 days)
  - **40:**

## Options (1)

1. Excellent. Distribute the research.

## Option 1 of 1: Excellent. Distribute the research.

Button text key: `STH_relics_flavour.202.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"doomsdayfrag2"*
- **Randomly choose one of:**
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Physics Research
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Society Research
  - **5:**
    - **The owner:**
      - **Medium Scaling Research Reward:**
        - Research Type: Engineering Research

### Flags set

`doomsdayfrag2`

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
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.202.md) (`STH_relics_flavour.202`) <- **this event**
- depth 1: [Doomsday Machine Fragment](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.203.md) (`STH_relics_flavour.203`)
- depth 2: [Doomsday fragment destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.204.md) (`STH_relics_flavour.204`)

## Flags set by this event

`doomsdayfrag2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
