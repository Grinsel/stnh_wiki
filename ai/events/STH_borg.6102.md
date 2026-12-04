# The Borg have adapted

- **Type:** Event
- **ID:** `STH_borg.6102`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6102](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6102)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_borg.6102.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is Borg Empire: **yes**
- Is In Combat: **yes**
- **For any owned ship where:**
  - Has Component: Borg Central Plexus OR Has Component: Borg Central Plexus OR Has Component: Borg Central Plexus
- **Not:** Fleet flag *"adaptation_lockout"* is set
- **Any Combatant Fleet:**
  - **The owner:**
    - Is Borg Empire: **no**
    - Is Hostile: Root.Owner
    - **Not:** Has Crisis Level: Existential Threat
  - **None of these:**
    - Fleet flag *"adaptation_triggered"* is set
    - *@solar_system = true*
    - Ship class is **Mining Station**
    - Ship class is **Research Station**
    - Is Civilian: **yes**
  - **Any one of:**
    - **The owner:**
      - Is Undine Empire: **no**
    - **The root scope -> The owner:**
      - Has Active Tradition: Folded-Subspace Field Emitters

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Combatant Fleet:**
  - **Where:**
    - **The owner:**
      - Is Borg Empire: **no**
      - Is Hostile: Root.Owner
      - **Not:** Has Crisis Level: Existential Threat
    - **None of these:**
      - Fleet flag *"adaptation_triggered"* is set
      - *@solar_system = true*
      - Ship class is **Mining Station**
      - Ship class is **Research Station**
      - Is Civilian: **yes**
    - **Any one of:**
      - **The owner:**
        - Is Undine Empire: **no**
      - **The root scope -> The owner:**
        - Has Active Tradition: Folded-Subspace Field Emitters
  - **The owner:**
    - Trigger event [STH_borg.6100](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md)
  - **Set Timed Fleet Flag:**
    - Flag: Adaptation Triggered
    - *@solar_system = true*
    - `days = 5`

## Triggered By (3)

Events that fire this event:

- [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`) - via its own effects (not a specific option)
- [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md) - via its own effects (not a specific option)
- [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Reactive Adaptation Engaged](https://www.stnewhorizons.org/ai/events/STH_borg.6101.md) (`STH_borg.6101`)
- depth 1: [The Borg have adapted](https://www.stnewhorizons.org/ai/events/STH_borg.6102.md) (`STH_borg.6102`) <- **this event**
- depth 2: [`STH_borg.6100`](https://www.stnewhorizons.org/ai/events/STH_borg.6100.md)
- depth 2: [`STH_borg.6103`](https://www.stnewhorizons.org/ai/events/STH_borg.6103.md)
- depth 2: [`STH_borg.6104`](https://www.stnewhorizons.org/ai/events/STH_borg.6104.md)

## Flags set by this event

`adaptation_triggered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
