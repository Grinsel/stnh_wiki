# Kir'Shara

- **Type:** Event
- **ID:** `STH_vulcan_story.1013`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1013](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Kir'Shara (text key `STH_vulcan_story.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kirShara` ([image](https://www.stnewhorizons.org/pictures/kirShara.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With the katra of Surak in \[FromFrom.GetHerHis\] mind, \[FromFrom.GetName\] is able to locate the underground monastery where the Kir'Shara has been kept safe for centuries.

A small elongated pyramid with \[From.GetSpeciesName\] writing alongside its faces, the Kir'Shara shows evidence of containing advanced storage and display technology.

T'Pau argues that the only logical course of action now is to present the Kir'Shara to the council of ministers and argue their innocence.

\[FromFrom.GetName\] instead suggests that perhaps the Kir'Shara would be safer offworld, arguing they should locate a shuttle and return to \[FromFrom.GetHerHis\] ship in orbit.

## Description variant 2 of 2

With the help of \[FromFrom.GetName\], Syrran and T'Pau are able to locate the underground monastery where the Kir'Shara has been kept safe for centuries.

A small elongated pyramid with \[From.GetSpeciesName\] writing alongside its faces, the Kir'Shara shows evidence of containing advanced storage and display technology.

T'Pau argues that the only logical course of action now is to present the Kir'Shara to the council of ministers and argue their innocence.

\[FromFrom.GetName\] instead suggests that perhaps the Kir'Shara would be safer offworld, arguing they should locate a shuttle and return to \[FromFrom.GetHerHis\] ship in orbit.

## Options (2)

1. Take the Kir'Shara to the Capital.
2. Take the Kir'Shara to \[Root.Capital.GetName\].

## Option 1 of 2: Take the Kir'Shara to the Capital.

Button text key: `STH_vulcan_story.1013.a`

### Effects

- Trigger event [STH_vulcan_story.1014](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1014.md) after 56 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 95`

### Triggers events

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1014.md) (`STH_vulcan_story.1014`)

## Option 2 of 2: Take the Kir'Shara to \[Root.Capital.GetName\].

Button text key: `STH_vulcan_story.1013.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - Trigger event [STH_vulcan_story.1030](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) after 3 days
    - **75:**
      - Trigger event [STH_vulcan_story.1032](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1032.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) (`STH_vulcan_story.1030`)
- [Disabled Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1032.md) (`STH_vulcan_story.1032`)

## Triggered By (1)

Events that fire this event:

- [The Forge](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1012.md) (`STH_vulcan_story.1012`) - via option 1 "Understood."

## Triggers (3)

Events this event fires:

- [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1014.md) (`STH_vulcan_story.1014`) - from option 1
- [Destroyed Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1030.md) (`STH_vulcan_story.1030`) - from option 2
- [Disabled Shuttle](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1032.md) (`STH_vulcan_story.1032`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1000.md) (`STH_vulcan_story.1000`); this event is at depth 10.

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
- depth 10: [Kir'Shara](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1013.md) (`STH_vulcan_story.1013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
