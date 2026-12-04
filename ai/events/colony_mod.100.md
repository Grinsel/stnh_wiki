# Planet of the Titans

- **Type:** Event
- **ID:** `colony_mod.100`
- **Listed in:** [Events > colony_mod](https://www.stnewhorizons.org/ai/events/groups/colony-mod.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony_mod&selectedEvent=colony_mod.100](https://www.stnewhorizons.org/events.html?namespace=colony_mod&selectedEvent=colony_mod.100)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `colony_mod` (faction: generic, category: colony, 2 events)
- **Title:** Planet of the Titans (text key `colony_mod.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `colony_events_3.txt`

## Description

\[From.GetName\] is home to Titanic Life, some of which are so numerous and dangerous that they render some areas of the planet inhospitable for any species.

## Trigger Conditions

The event can only fire if:

- The source exists
- **FROM:**
  - Has active modifier **Titanic Life**
  - **Not:** Has Carrier Flag: Titanic Blocker Setup
- **The owner:**
  - Country flag *"discovered_modifier_planet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Set Carrier Flag: Titanic Blocker Setup

## Options (1)

1. Worrying.

## Option 1 of 1: Worrying.

Button text key: `WORRYING`

**Tooltip:** *We will have to avoid those areas if we ever set foot down there.* (key `titantic_blocker_tooltip`)

### Effects

- ***Behind the scenes:***
  - **FROM:**
    - Add deposit: **Titanic Lifeforms**
    - Add deposit: **Titanic Lifeforms**
    - Add deposit: **Titanic Lifeforms**
- **Owner:**
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 12`
    - `min = 250`
    - `max = 100000`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_survey_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
