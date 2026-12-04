# Kir'Shara

- **Type:** Event
- **ID:** `STH_vulcan_story.1014`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1014](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Kir'Shara (text key `STH_vulcan_story.1014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The journey from Vulcan's Forge to the Capital is long and arduous, but \[FromFrom.GetName\] and T'Pau eventually arrive at the city outskirts.

Finding shelter with a Syrrannite sympathiser, the pair carefully plan their next move to confront the Council with the Kir'Shara and demonstrate their innocence.

## Description variant 2 of 2

The journey from Vulcan's Forge to the Capital is long and arduous, but \[FromFrom.GetName\], Syrran and T'Pau eventually arrive at the city outskirts.

Finding shelter with a Syrrannite sympathiser, the group carefully plan their next move to confront the Council with the Kir'Shara and demonstrate their innocence.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vulcan_story.1014.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_vulcan_story.1015](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1015.md) after 7 days

### Triggers events

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1015.md) (`STH_vulcan_story.1015`)

## Triggered By (2)

Events that fire this event:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`) - via option 1 "Take the Kir'Shara to the Capital."
- [Disabled Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1033.md) (`STH_vulcan_story.1033`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1015.md) (`STH_vulcan_story.1015`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`)
- depth 1: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1001.md) (`STH_vulcan_story.1001`)
- depth 2: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1050.md) (`STH_vulcan_story.1050`)
- depth 3: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1051.md) (`STH_vulcan_story.1051`)
- depth 4: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1006.md) (`STH_vulcan_story.1006`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1005.md) (`STH_vulcan_story.1005`)
- depth 6: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1007.md) (`STH_vulcan_story.1007`)
- depth 7: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1008.md) (`STH_vulcan_story.1008`)
- depth 8: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1009.md) (`STH_vulcan_story.1009`)
- depth 9: [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`)
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`)
- depth 11: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1014.md) (`STH_vulcan_story.1014`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
