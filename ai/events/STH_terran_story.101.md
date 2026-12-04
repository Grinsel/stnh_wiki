# The NX Project

- **Type:** Event
- **ID:** `STH_terran_story.101`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.101](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** The NX Project (text key `STH_terran_story.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `STH_GFX_terran_nx_construction` ([image](https://www.stnewhorizons.org/pictures/terran_nx_construction.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

It has been decided that in order to better understand potential advantages and disadvantages of future NX class ships, a prototype vessel, codenamed NX-01, must be deployed first.

After its completion, the adjustments and corrections in production methods, as well as information gathered during the field tests, will be used in further deployment of the NX-02 and -03.

With all the theories and hypotheses around the NX Project one thing is certain, together the three warships will undoubtedly ensure the rebellion's total destruction.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"builtNXterran"* is set
  - **For any owned ship where:**
    - Ship flag *"terran_nx_01"* is set
- Country flag *"terran_empire"* is set

## Options (1)

1. To victory!

## Option 1 of 1: To victory!

Button text key: `STH_terran_story.101.a`

### Effects

- **Enable special project:**
  - Name: NX-01
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered By (1)

Events that fire this event:

- [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`) - via option 1 "Proceed with the NX Project."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_MirrorUniverse_event.3`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.3.md)
- depth 1: [Rebellion!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.4.md) (`STH_MirrorUniverse_event.4`)
- depth 2: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.60.md) (`STH_MirrorUniverse_event.60`)
- depth 2: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.100.md) (`STH_terran_story.100`)
- depth 3: [The NX Project](https://www.stnewhorizons.org/ai/events/STH_terran_story.101.md) (`STH_terran_story.101`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
