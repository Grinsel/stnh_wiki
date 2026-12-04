# Acamarian Blood

- **Type:** Event
- **ID:** `STH_acamaria_story.100`
- **Listed in:** [Events > STH_acamaria_story](https://www.stnewhorizons.org/ai/events/groups/sth-acamaria-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.100](https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_acamaria_story` (faction: generic, category: story, 8 events)
- **Title:** Acamarian Blood (text key `STH_acamaria_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_acamar_planet` ([image](https://www.stnewhorizons.org/pictures/acamar_planet.webp))
- **Source file:** `STH_acamarian_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Despite \[Root.GetName\] efforts at mediation, the Gatherers have mobilized a fleet to put an end to Acamarian interference in their way of life.

## Description variant 2 of 2

Fed up with Acamarian attempts to capture and control them, the Gatherers have risen up in rebellion against the Acamarians.

## Options (1)

1. They will be dealt with.

## Option 1 of 1: They will be dealt with.

Button text key: `STH_acamaria_story.100.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"acamarian_sovereignty"* is set
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
    - Remember this as target *"gatherer_base"*
- **Create a new country:**
  - Name: The Gatherers
  - Type: Pirate
  - Name List: Acamarian
  - Auto Delete: **yes**
- **The newly created country:**
  - Set country flag *"acamarian_gatherers"*
  - Remember this as target *"acamarian_gatherers"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
  - Name: The Gatherers
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "acamarian gatherers"
    - Set fleet flag *"acamarian_gatherers"*
    - Remember this as target *"acamarian_gatherers"*
    - **Create a new ship:**
      - Name:
      - Design: NAME Black Earl
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
    - **Create a new ship:**
      - Name:
      - Design: NAME Reaver
      - Graphical Culture: Pirate 01
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:gatherer_base
    - +100 Distance
    - Angle:

### Flags set

`acamarian_gatherers`

## Triggered By (5)

Events that fire this event:

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`) - via option 2 "Let the Acamarians handle this."
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`) - via option 1 "The Gatherers will be found and brought to justice."
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.3.md) (`STH_acamaria_story.3`) - via option 1 "Continue the mediation."
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`) - via option 1 "Investigate the death."
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.5.md) (`STH_acamaria_story.5`) - via option 1 "We must find out who is responsible."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`) <- **this event**
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.3.md) (`STH_acamaria_story.3`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.5.md) (`STH_acamaria_story.5`)
- depth 3: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.6.md) (`STH_acamaria_story.6`)

## Flags set by this event

`acamarian_gatherers`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
