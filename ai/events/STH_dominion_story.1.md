# The Hundred

- **Type:** Event
- **ID:** `STH_dominion_story.1`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Hundred (text key `STH_dominion_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_empireDominion` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

A thought has spread throughout the Great Link: to understand the Solids we must live as them again. By sending a hundred of our spawn out into the galaxy, they may return in due course with invaluable information on the threats that could affect our people.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"stnh_no_events_mode"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 2
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 56
- Country flag *"the_dominion"* is set
- Has Energy Credits: Amount: at least 200
- **Not:** Country flag *"the_hundred_started"* is set

## Options (2)

1. Initiate the project.
2. Reject the project.

## Option 1 of 2: Initiate the project.

Button text key: `STH_dominion_story.1.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200

### Effects

- **Enable special project:**
  - Name: The Hundred
  - Owner: Root
  - Location: Root.Capital Scope
- Set country flag *"the_hundred_started"*

### Flags set

`the_hundred_started`

## Option 2 of 2: Reject the project.

Button text key: `STH_dominion_story.1.b`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`the_hundred_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
