# Three Year Mission 1: Distress Call

- **Type:** Event
- **ID:** `STH_expedition_4.2026`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2026](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Distress Call (text key `STH_expedition.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Arriving at the source of the distress call near the team has come across a passenger transport in trouble.

Answering the hail, the \[Root.Owner.GetCaptainTitle\] of the freighter appears disheveled and injured.

'Thank you for answering our distress call, \[Root.Owner.GetCaptainTitle\]. We're carrying passengers on a tour of the system but our warp drive was damaged in an Ion storm.'

An engineering team dispatched to the vessel is quickly able to repair the ship's engines.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Continue the mission.
2. Continue the mission.
3. Continue the mission.

## Option 1 of 3: Continue the mission.

Button text key: `STH_expedition.26.a`

### Effects

- **The owner:**
  - Large Plus Fixed Physics Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +300 Add Experience

## Option 2 of 3: Continue the mission.

Button text key: `STH_expedition.26.b`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_hero1_year_2"* is set

### Effects

- **The owner:**
  - Large Plus Fixed Physics Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +200 Add Experience

## Option 3 of 3: Continue the mission.

Button text key: `STH_expedition.26.c`

### Shows if

The option is only shown if:

- Country flag *"STH_expedition_hero1_year_3"* is set

### Effects

- **The owner:**
  - Large Plus Fixed Physics Reward: **yes**
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - +200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`) - via option 1 "Dispatch a rescue mission."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2025.md) (`STH_expedition_4.2025`)
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2026.md) (`STH_expedition_4.2026`) <- **this event**
- depth 1: [Three Year Mission 1: Distress Call](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2027.md) (`STH_expedition_4.2027`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
