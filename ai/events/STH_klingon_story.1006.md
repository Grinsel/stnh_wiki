# Incoming Transmission - Doctor Antaak

- **Type:** Event
- **ID:** `STH_klingon_story.1006`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1006](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Transmission - Doctor Antaak (text key `STH_klingon_story.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

\[Root.GetRulerTitle\]! The unthinkable has happened - the virus we were using as a control vector for the Human Augment DNA insertion has mutated. The population of \[augmentTestColony.GetName\] have all been infected now.

While most are expected to recover, the positive DNA augmentations failed to take root, leaving only the cosmetic changes to the infected. We need more medical experts on the ground.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "antaak" exists
- **Otherwise:**
  - **Create a new species:**
    - Name: Klingon
    - Class: TREKHEROES
    - Portrait: Antaak
    - **Traits:**
      - Trait: Brak'lul
      - Trait: Resilient
  - Ensure Male Antaak: **yes**

## Options (2)

1. No. \[augmentTestColony.GetName\] will be destroyed!
2. This is a disaster...

## Option 1 of 2: No. \[augmentTestColony.GetName\] will be destroyed!

Button text key: `STH_klingon_story.1006.a`

### Effects

- **Response text:** But \[Root.GetRulerTitle\], that's no guarantee the virus won't escape!
- **Enable special project:**
  - Name: Destroy Infected Colony
  - Location: Event Target:AugmentTestColony
  - Owner: Root

## Option 2 of 2: This is a disaster...

Button text key: `STH_klingon_story.1006.b`

### Effects

- **Response text:** I won't rest until I have found a cure...
- ***Behind the scenes:***
  - Trigger event [STH_klingon_story.1008](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) after 30 days (random delay up to 15 days)

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`) - via option 1 "Proceed with your original energy budget.", option 2 "Proceed with the extra energy."

## Triggers (1)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`) - from option 2

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`) <- **this event**
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
