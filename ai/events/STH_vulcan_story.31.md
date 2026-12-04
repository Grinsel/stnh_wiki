# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.31`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.31](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.31)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

Arriving at \[pjem_planet.GetName\], \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] is greeted in a perfunctory manner by T'Kosh, the monastery elder.

After a short tour of the monastery entrance hall, T'Kosh appears eager to send \[Root.GetLeaderName\] on \[Root.Leader.GetHerHis\] way. Unsure whether the odd behaviour is typical for the monks to all visitors, or whether something else is bothering the elder \[vulcanCountry.GetSpeciesName\], \[Root.GetLeaderName\] mulls investigating further.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Remember this as target *"vulcanCountry"*
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Pjem Planet
    - Remember this as target *"pjem_planet"*
- **The fleet:**
  - Set Event Locked: **yes**

## Options (2)

1. Investigate further.
2. This is not our concern.

## Option 1 of 2: Investigate further.

Button text key: `STH_vulcan_story.31.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_vulcan_story.32](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) after 7 days
    - **90:**
      - Trigger event [STH_vulcan_story.33](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)

## Option 2 of 2: This is not our concern.

Button text key: `STH_vulcan_story.31.b`

### Effects

- **The owner:**
  - Small Fixed Society Reward: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"pjem_visit_in_progress"*
  - **The fleet:**
    - Set Event Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggers (2)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`) - from option 1
- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`) <- **this event**
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
