# Gomtuu Found

- **Type:** Event
- **ID:** `STH_undine_story.2004`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2004](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Gomtuu Found (text key `STH_undine_story.2004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

This strange creature pocesses much knowledge and power, power which could rightlyfully be ours. If it cannot hold onto its power, then it must be considered weak. We should attack it and take its gifts for the Undine.

Letting it go would be a sign of weakness on our part.

## Options (2)

1. Attack the Gomtuu.
2. It is not worth our interest.

## Option 1 of 2: Attack the Gomtuu.

Button text key: `STH_undine_story.2004.a`

### Effects

- **Target "undine gomtuu country":**
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"undine_gomtuu_fleet"* is set
  - Trigger event [STH_undine_story.2007](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

### Triggers events

- [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

## Option 2 of 2: It is not worth our interest.

Button text key: `STH_undine_story.2004.b`

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"undine_gomtuu_fleet"* is set
  - Trigger event [STH_undine_story.2005](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md)

### Triggers events

- [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`)

## Triggered By (1)

Events that fire this event:

- [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`) - via option 4 "Close communications."

## Triggers (2)

Events this event fires:

- [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`) - from option 2
- [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`)
- depth 1: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`)
- depth 2: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`) <- **this event**
- depth 3: [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`)
- depth 3: [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
