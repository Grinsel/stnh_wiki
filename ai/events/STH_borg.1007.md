# The End of the Collective

- **Type:** Event
- **ID:** `STH_borg.1007`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1007](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** The End of the Collective (text key `STH_borg.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The \[LastKilledCountryName\] have been destroyed, and with their loss the galaxy has been made safer.

Picking through the ruins of the \[LastKilledCountryName\]'s ships and worlds will take months, but the potential for technological gain is significant.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_borg.1007.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - **Give Technology:**
      - Tech: Interlinked Transwarp Network
  - **25:**
    - **Give Technology:**
      - Tech: Tritanium Shape Memory Alloy Hull
  - **25:**
    - **Give Technology:**
      - Tech: Coherent Cutting Beam
  - **25:**
    - **Give Technology:**
      - Tech: Tri-Reinforced Cutting Beam

## Triggered By (1)

Events that fire this event:

- [`STH_borg.1006`](https://www.stnewhorizons.org/ai/events/STH_borg.1006.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_borg.1006`](https://www.stnewhorizons.org/ai/events/STH_borg.1006.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.1006`](https://www.stnewhorizons.org/ai/events/STH_borg.1006.md)
- depth 1: [The End of the Collective](https://www.stnewhorizons.org/ai/events/STH_borg.1007.md) (`STH_borg.1007`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
