# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.18`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.18](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theOrbOfProphecy1` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

The death of \[fromfrom.GetName\] has meant that the Orb of Prophecy kept in \[fromfrom.GetHerHis\] care can now be given to the Kai for safekeeping alongside the other Orbs.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_bajoran_story.18.a`

### Effects

- Set country flag *"orb_of_prophecy"*
- ***Behind the scenes:***
  - Remove Saved Leader: TempLeaderOrbCustodian

### Flags set

`orb_of_prophecy`

## Triggered By (1)

Events that fire this event:

- [`STH_bajoran_story.17`](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.17.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_bajoran_story.17`](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.17.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_story.17`](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.17.md)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.18.md) (`STH_bajoran_story.18`) <- **this event**

## Flags set by this event

`orb_of_prophecy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
