# Flagship 3-Year Mission Year 2: Strange Events

- **Type:** Event
- **ID:** `STH_expedition_4.463`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.463](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.463)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Strange Events (text key `STH_expedition.463.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong1` ([image](https://www.stnewhorizons.org/pictures/lonely_among1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The ship has remained too close to the lightning cloud for too long, and a lightning bolt has struck the warp nacelles resulting in a cascade to the warp core. The chief engineer informs the bridge that there is nothing that they can do, the warp core will breach imminently.

The First Officer signals for the crew to abandon ship and can only hope the crew can reach the escape pods in time...

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. The ship explodes.

## Option 1 of 1: The ship explodes.

Button text key: `STH_expedition.463.a`

### Effects

- **Target "sth expedition hero Leader 1":**
  - Lose trait: **On an Expedition**
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_flagship"* is set
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
- **Target "sth expedition flagship":**
  - Set Disabled: **no**
  - Destroy Ship: This
- Remove country flag *"sth_expedition_flag_ongoing"*
- Remove country flag *"STH_expedition_flag_year_2"*
- Clear Global Event Target: Sth Expedition Hero Leader 1
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`) - via option 2 "Keep looking."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) (`STH_expedition_4.460`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) (`STH_expedition_4.461`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`)
- depth 2: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.463.md) (`STH_expedition_4.463`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
