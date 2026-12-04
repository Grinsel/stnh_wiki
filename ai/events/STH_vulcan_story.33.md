# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.33`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.33](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.33)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s concern appears to have been warranted, as further investigation of the grounds has uncovered the presence of an \[andorianCountry.GetSpeciesName\] strike team holding most of the monks hostage.

Claiming that the monastery is being used to hide a subspace listening post targeting the \[andorianCountry.GetName\], their leader threatens to detain \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and the rest of the away team as \[From.GetSpeciesName\] collaborators.

## Description variant 2 of 2

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s concern appears to have been warranted, as further investigation of the grounds has uncovered the presence of a strike team of blue-skinned aliens holding most of the monks hostage.

Identifying themselves as Andorians, they claim that the monastery is being used to hide a subspace listening post targeting their people. The strike team leader threatens to detain \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] and the rest of the away team as \[From.GetSpeciesName\] collaborators.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this as target *"andorianCountry"*

## Options (2)

1. Attempt a rescue.
2. This is none of our concern!

## Option 1 of 2: Attempt a rescue.

Button text key: `STH_vulcan_story.33.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **20:**
      - Trigger event [STH_vulcan_story.36](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) after 3 days
    - **80:**
      - Trigger event [STH_vulcan_story.37](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) after 3 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Establish Communications: Event Target:United Earth

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)

## Option 2 of 2: This is none of our concern!

Button text key: `STH_vulcan_story.33.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_vulcan_story.34](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md)
  - **The fleet:**
    - Set Event Locked: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Establish Communications: Event Target:United Earth

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`) - via option 1 "Investigate further."

## Triggers (3)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`) - from option 2
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`) - from option 1
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`) <- **this event**
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
