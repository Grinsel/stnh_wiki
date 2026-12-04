# STH_borg.6

- **Type:** Event
- **ID:** `STH_borg.6`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Military Ship**
- **The owner:**
  - Is an Assimilator empire
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Country flag *"enhanced_borg_bombardment"* is set
- **Then do:**
  - **The fleet:**
    - Set Fleet Bombardment Stance: Colony Harvest Enhanced
- **Otherwise:**
  - **The fleet:**
    - Set Fleet Bombardment Stance: Colony Harvest

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

## Triggered By (1)

Events that fire this event:

- [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.2`](https://www.stnewhorizons.org/ai/events/STH_technology.2.md)
- depth 1: [Bombardment Protocol Enhancement](https://www.stnewhorizons.org/ai/events/STH_borg_story.200.md) (`STH_borg_story.200`)
- depth 1: [Anomalous Chronometric Signal](https://www.stnewhorizons.org/ai/events/STH_borg_story.250.md) (`STH_borg_story.250`)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1021.md) (`STH_technology.1021`)
- depth 1: [Plasma Torpedo Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1022.md) (`STH_technology.1022`)
- depth 1: [Weapons Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1023.md) (`STH_technology.1023`)
- depth 2: [`STH_borg.6`](https://www.stnewhorizons.org/ai/events/STH_borg.6.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
