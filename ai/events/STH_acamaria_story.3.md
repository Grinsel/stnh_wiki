# Acamarian Blood

- **Type:** Event
- **ID:** `STH_acamaria_story.3`
- **Listed in:** [Events > STH_acamaria_story](https://www.stnewhorizons.org/ai/events/groups/sth-acamaria-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_acamaria_story` (faction: generic, category: story, 8 events)
- **Title:** Acamarian Blood (text key `STH_acamaria_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_acamar_planet` ([image](https://www.stnewhorizons.org/pictures/acamar_planet.webp))
- **Source file:** `STH_acamarian_story_events.txt`

## Description

The Acamarians have told us of a Gatherer encampment in a nearby cluster. Once there, scanners found life sign readings, thermal radiation and carbon dioxide emissions that were indicative of combustion on Gamma Hromi II.

Upon further investigation, this is indeed the location of a group of Gatherers, and while some are wary of the Acamarians restrictions and \[Root.GetName\] involvement, many among them are willing to open a dialogue with their homeworld concerning the possibility of reconciliation.

## Options (1)

1. Continue the mediation.

## Option 1 of 1: Continue the mediation.

Button text key: `STH_acamaria_story.3.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **14:**
      - Trigger event [STH_acamaria_story.100](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) after 30 days (random delay up to 15 days)
    - **6:**
      - Trigger event [STH_acamaria_story.101](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) after 30 days (random delay up to 15 days)
    - **80:**
      - Trigger event [STH_acamaria_story.4](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) after 3 days (random delay up to 4 days)

### Triggers events

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`)
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`)
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`)

## Triggered By (1)

Events that fire this event:

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`) - via option 1 "The Gatherers will be found and brought to justice."

## Triggers (3)

Events this event fires:

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`) - from option 1
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`) - from option 1
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.3.md) (`STH_acamaria_story.3`) <- **this event**
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.5.md) (`STH_acamaria_story.5`)
- depth 3: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.6.md) (`STH_acamaria_story.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
