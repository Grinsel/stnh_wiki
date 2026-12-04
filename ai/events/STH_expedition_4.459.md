# Flagship 3-Year Mission Year 2: Strange Events

- **Type:** Event
- **ID:** `STH_expedition_4.459`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.459](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.459)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Strange Events (text key `STH_expedition.459.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong1` ([image](https://www.stnewhorizons.org/pictures/lonely_among1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The ship stops directly in front of the space cloud, before they can be stopped the Captain activates the transporter and beams into the cloud. Numerous lightning strikes rattle the hull, each causing more damage than the last, we will not be able to stay here much longer

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (2)

1. The captain is dead.
2. We must keep searching.

## Option 1 of 2: The captain is dead.

Button text key: `STH_expedition.459.a`

### Effects

- **Target "sth expedition hero Leader 1":**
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
- Remove country flag *"sth_expedition_flag_ongoing"*
- Remove country flag *"STH_expedition_flag_year_2"*
- Clear Global Event Target: Sth Expedition Hero Leader 1
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Flagship Expedition: To Boldly Go
  - Abort Situation: This

## Option 2 of 2: We must keep searching.

Button text key: `STH_expedition.459.b`

### Effects

- **Randomly choose one of:**
  - **30:**
    - Trigger event [STH_expedition_4.460](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) after 15 days (random delay up to 5 days)
  - **30:**
    - Trigger event [STH_expedition_4.462](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) after 15 days (random delay up to 5 days)
  - **5:**
    - Trigger event [STH_expedition_4.461](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) after 15 days (random delay up to 5 days)

### Triggers events

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) (`STH_expedition_4.460`)
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) (`STH_expedition_4.461`)
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`)

## Triggers (3)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) (`STH_expedition_4.460`) - from option 2
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) (`STH_expedition_4.461`) - from option 2
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`) - from option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`) <- **this event**
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) (`STH_expedition_4.460`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) (`STH_expedition_4.461`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`)
- depth 2: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.463.md) (`STH_expedition_4.463`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
