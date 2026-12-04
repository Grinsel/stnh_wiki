# Fluidic Parasites destroyed

- **Type:** Event
- **ID:** `STH_undine_story.2502`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2502](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2502)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Fluidic Parasites destroyed (text key `STH_undine_story.2502.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undinePlanetKiller` ([image](https://www.stnewhorizons.org/pictures/undinePlanetKiller.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

We have defeated this latest infestation into our domain, we must remain vigilant for further attacks.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set
- **FromFromFrom:**
  - Fleet flag *"undine_critters_1"* is set OR Fleet flag *"undine_critters_2"* is set OR Fleet flag *"undine_critters_3"* is set
- **FROM:**
  - Country flag *"fluidic_critters"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **70:**
  - **30:**
    - Set country flag *"fluidic_critters_stopped"*

## Options (1)

1. Our space is clean once again.

## Option 1 of 1: Our space is clean once again.

Button text key: `STH_undine_story.2502.a`

### Effects

- **Randomly choose one of:**
  - **25:**
    - Small Fixed Food Reward: **yes**
  - **25:**
    - Small Fixed Minerals Reward: **yes**
  - **25:**
    - Small Fixed Energy Reward: **yes**
  - **25:**
    - Large Fixed Pergium Reward: **yes**
  - **25:**
    - Large Fixed Water Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`fluidic_critters_stopped`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
