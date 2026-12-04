# Scientists wants an audience

- **Type:** Event
- **ID:** `STH_terran_story.200`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.200](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Scientists wants an audience (text key `STH_terran_story.200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terran_flag` ([image](https://www.stnewhorizons.org/pictures/terran_flag.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

\[Root.Ruler.GetTitle\] \[Root.Ruler.GetName\] one of our eminent scientists has requested a moment of your time to discuss a scientific breakthrough they have been working on in private.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- Has adopted tradition **Dominus**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Set leader flag *"terran_scientist"*
  - Remember this as target *"terran_scientist"*

## Options (2)

1. Grant them an audience.
2. This as a waste of time.

## Option 1 of 2: Grant them an audience.

Button text key: `STH_terran_story.200.a`

### Effects

- Trigger event [STH_terran_story.201](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) after 5 days

### Triggers events

- [Red Matter](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) (`STH_terran_story.201`)

## Option 2 of 2: This as a waste of time.

Button text key: `STH_terran_story.200.b`

## Triggered By (1)

Events that fire this event:

- [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Red Matter](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) (`STH_terran_story.201`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md)
- depth 1: [Scientists wants an audience](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) (`STH_terran_story.200`) <- **this event**
- depth 2: [Red Matter](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) (`STH_terran_story.201`)

## Flags set by this event

`terran_scientist`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
