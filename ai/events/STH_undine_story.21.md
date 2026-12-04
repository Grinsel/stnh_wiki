# Andine homeworld located

- **Type:** Event
- **ID:** `STH_undine_story.21`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.21](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Andine homeworld located (text key `STH_undine_story.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

After pulling apart and investigating every inch of the temple our investigators have discovered a number of partially erased data nodes containing the evacuation and destination of the Andine fleet.

A remote sector which they have named 'Illumindine', a direct reference to their views on the mastery of the mind over biological purity.

Now that their home has been discovered we can plot a course and prepare their demise.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"undine_rebels_1"*
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_home"* is set
  - Remember this as target *"undine_rebel_system_link"*

## Options (1)

1. Prepare our warriors.

## Option 1 of 1: Prepare our warriors.

Button text key: `STH_undine_story.21.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_undine_story.22](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) after 3 days
- **Pick a random system:**
  - **Where:**
    - Star flag *"fluidic_space_11"* is set
  - **Add Hyperlane:**
    - From: THIS
    - To: Event Target:Undine Rebel System Link

### Triggers events

- [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)

## Triggers (1)

Events this event fires:

- [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`)
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`) <- **this event**
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

## Flags set by this event

`undine_rebels_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
