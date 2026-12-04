# \[From.GetName\]

- **Type:** Event
- **ID:** `STH_united_earth_story.105`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.105](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** \[From.GetName\] (text key `STH_united_earth_story.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseSeleya2` ([image](https://www.stnewhorizons.org/pictures/expanseSeleya2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The \[From.GetName\] and its crew have been killed while aiding the defence against the Xindi weapon. Regardless of the outcome of the battle, the \[From.GetName\]'s crew will be remembered for their sacrifice for the future of Humanity.

The High Command has decided that their memorial will be the continuation of the ship's name, with another vessel to be named the \[From.GetName\].

**Condition** (this text is used if):

- **None of the following:**
  - **The source:**
    - Country flag *"xindi_crisis_complete_loss"* is set

## Description variant 2 of 2

The \[From.GetName\] and its crew have been killed while aiding the defence against the Xindi weapon. Regardless of the outcome of the battle, the \[From.GetName\]'s crew will be remembered for their sacrifice for the future of Humanity.

The High Command has decided that their memorial will be the continuation of the ship's name, with another vessel to be named the \[From.GetName\].

**Condition** (this text is used if):

- **The source:**
  - Country flag *"xindi_crisis_complete_loss"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Spawn Hero Ship ENT VUL: **yes**
- **Target "VSS Seleya":**
  - **Set Location:**
    - **Target:** Root.capital_scope
    - +400 Distance
    - Angle:

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) (`STH_united_earth_story.100`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) (`STH_united_earth_story.101`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) (`STH_united_earth_story.102`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) (`STH_united_earth_story.103`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) (`STH_united_earth_story.104`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) (`STH_united_earth_story.105`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
