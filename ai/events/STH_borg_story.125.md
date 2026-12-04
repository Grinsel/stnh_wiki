# Lost Contact

- **Type:** Event
- **ID:** `STH_borg_story.125`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.125](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Lost Contact (text key `STH_borg_story.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

We have lost all contact with the team sent to the Borg cube. Our last sensor sweep indicated rising power levels throughout the interior. It seems likely that the Collective was alerted to the team's presence and that they have been assimilated. We should now consider more conventional means to stop the Cube's advance.

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_has_locutus"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source (3rd level):**
  - Set Event Locked: **no**
- **The source's source:**
  - Set Event Locked: **no**

## Options (1)

1. All ships, attack.

## Option 1 of 1: All ships, attack.

Button text key: `STH_borg_story.125.a`

### Effects

- Remove country flag *"locutus_rescue_in_progress"*
- Remove country flag *"assimilation_cube_has_locutus"*

## Triggered By (1)

Events that fire this event:

- [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`) - via option 1 "Send in the commandos.", option 2 "Send the science team."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rescue Attempt](https://www.stnewhorizons.org/ai/events/STH_borg_story.123.md) (`STH_borg_story.123`)
- depth 1: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.124.md) (`STH_borg_story.124`)
- depth 1: [Lost Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.125.md) (`STH_borg_story.125`) <- **this event**
- depth 1: [Locutus Recovered](https://www.stnewhorizons.org/ai/events/STH_borg_story.126.md) (`STH_borg_story.126`)
- depth 2: [Locutus Killed](https://www.stnewhorizons.org/ai/events/STH_borg_story.127.md) (`STH_borg_story.127`)
- depth 2: [Locutus Captured](https://www.stnewhorizons.org/ai/events/STH_borg_story.128.md) (`STH_borg_story.128`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
