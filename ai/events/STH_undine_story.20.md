# Ancient Undine Temple

- **Type:** Event
- **ID:** `STH_undine_story.20`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.20](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Ancient Undine Temple (text key `STH_undine_story.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our archaeologists on Schima have been investigating the ruined temple and believe there may be key traces of where the Andine fled to.

Their continued existence has long been both a threat and insult to our biology and the call to investigate this temple and uncover any leads on their destination cannot be ignored. Our military leaders insist that we divert a science team to speed up the investigations within this temple.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Undine Schima
  - Remember this globally as target *"undine_schima"*

## Options (2)

1. Start the investigation.
2. Decline the investigation.

## Option 1 of 2: Start the investigation.

Button text key: `STH_undine_story.20.a`

### Effects

- **Add Stored Research:**
  - Type: Physics
  - `amount = 100`
- **Add Stored Research:**
  - Type: Society
  - `amount = 100`
- **Enable special project:**
  - Name: Investigate ancient temple
  - Location: Event Target:Undine Schima

## Option 2 of 2: Decline the investigation.

Button text key: `STH_undine_story.20.b`

### Effects

- **Add Stored Research:**
  - Type: Physics
  - `amount = 100`
- **Add Stored Research:**
  - Type: Society
  - `amount = 100`
- Set country flag *"andine_ignored"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_undine_story.31](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) after 400 days (random delay up to 100 days)
    - **50:**

### Triggers events

- [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)

### Flags set

`andine_ignored`

## Triggers (1)

Events this event fires:

- [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ancient Undine Temple](https://www.stnewhorizons.org/ai/events/STH_undine_story.20.md) (`STH_undine_story.20`) <- **this event**
- depth 1: [Under Attack!](https://www.stnewhorizons.org/ai/events/STH_undine_story.31.md) (`STH_undine_story.31`)
- depth 2: [`STH_undine_story.32`](https://www.stnewhorizons.org/ai/events/STH_undine_story.32.md)
- depth 2: [Incoming message](https://www.stnewhorizons.org/ai/events/STH_undine_story.22.md) (`STH_undine_story.22`)
- depth 3: [Andine homeworld located](https://www.stnewhorizons.org/ai/events/STH_undine_story.21.md) (`STH_undine_story.21`)
- depth 3: [Undine Civil War](https://www.stnewhorizons.org/ai/events/STH_undine_story.23.md) (`STH_undine_story.23`)
- depth 3: [No information found](https://www.stnewhorizons.org/ai/events/STH_undine_story.30.md) (`STH_undine_story.30`)

## Flags set by this event

`andine_ignored`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
