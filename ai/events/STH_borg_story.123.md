# Rescue Attempt

- **Type:** Event
- **ID:** `STH_borg_story.123`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.123](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.123)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Rescue Attempt (text key `STH_borg_story.123.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgShields` ([image](https://www.stnewhorizons.org/pictures/borgShields.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Before we confront the Borg Cube directly, the \[FromFrom.GetName\] has proposed a daring plan to rescue our lost officer, now known as Locutus of Borg. We can either send a commando team to cause as much damage as possible and hope they can retrieve Locutus by force, or we can send a science team who believe they can extract and de-assimilate Locutus before the Borg realize what is happening. The choice is yours.

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_has_locutus"* is set
- **Not:** Country flag *"locutus_rescue_in_progress"* is set
- **The source:**
  - Country flag *"assimilation_cube_country"* is set
- **The source (3rd level):**
  - Fleet flag *"borg_assimilation_fleet_1"* is set
  - The leader exists
  - **The leader:**
    - Leader flag *"wolf359_locutus"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"locutus_rescue_in_progress"*
- **FromFrom:**
  - Set Event Locked: **yes**
- **FromFromFrom:**
  - Set Event Locked: **yes**

## Options (2)

1. Send in the commandos.
2. Send the science team.

## Option 1 of 2: Send in the commandos.

Button text key: `STH_borg_story.123.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_borg_story.124](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) after 5 days
    - **40:**
      - Trigger event [STH_borg_story.125](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) after 5 days

### Triggers events

- [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)

## Option 2 of 2: Send the science team.

Button text key: `STH_borg_story.123.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_borg_story.124](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) after 5 days
    - **20:**
      - Trigger event [STH_borg_story.125](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) after 5 days
    - **40:**
      - Trigger event [STH_borg_story.126](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) after 5 days

### Triggers events

- [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)
- [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Triggers (3)

Events this event fires:

- [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`) - from option 1, option 2
- [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`) - from option 1, option 2
- [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`) <- **this event**
- depth 1: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- depth 1: [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`)
- depth 1: [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`)
- depth 2: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`)
- depth 2: [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`)

## Flags set by this event

`locutus_rescue_in_progress`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
