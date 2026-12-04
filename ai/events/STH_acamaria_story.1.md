# Acamarian Blood

- **Type:** Event
- **ID:** `STH_acamaria_story.1`
- **Listed in:** [Events > STH_acamaria_story](https://www.stnewhorizons.org/ai/events/groups/sth-acamaria-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_acamaria_story&selectedEvent=STH_acamaria_story.1)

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

A \[Root.GetName\] outpost has been found ransacked and stripped of everything valuable. Some blood found on the station was a rare iron-copper composite, unique to the Acamarians. This suggests the station was raided by the Gatherers, a nomadic sect of Acamarians that left the homeworld decades ago to continue their quarrelsome, pugnacious traditions that the homeworld wished to leave in the past.

## Trigger Conditions

The event can only fire if:

- Next Generation Era: **yes**
- **For any neighboring country where:**
  - Country flag *"acamarian_sovereignty"* is set

## Options (2)

1. Contact the Acamarians.
2. Let the Acamarians handle this.

## Option 1 of 2: Contact the Acamarians.

Button text key: `STH_acamaria_story.1.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"sth_acamaria_story_diplomacy_attempted"*
  - Trigger event [STH_acamaria_story.2](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) after 5 days (random delay up to 3 days)

### Triggers events

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`)

### Flags set

`sth_acamaria_story_diplomacy_attempted`

## Option 2 of 2: Let the Acamarians handle this.

Button text key: `STH_acamaria_story.1.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_acamaria_story.100](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) after 5 days
    - **30:**
      - Trigger event [STH_acamaria_story.101](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) after 5 days

### Triggers events

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`)
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (3)

Events this event fires:

- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`) - from option 1
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`) - from option 2
- [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.1.md) (`STH_acamaria_story.1`) <- **this event**
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.100.md) (`STH_acamaria_story.100`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.101.md) (`STH_acamaria_story.101`)
- depth 1: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.2.md) (`STH_acamaria_story.2`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.3.md) (`STH_acamaria_story.3`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.4.md) (`STH_acamaria_story.4`)
- depth 2: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.5.md) (`STH_acamaria_story.5`)
- depth 3: [Acamarian Blood](https://www.stnewhorizons.org/ai/events/STH_acamaria_story.6.md) (`STH_acamaria_story.6`)

## Flags set by this event

`sth_acamaria_story_diplomacy_attempted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
