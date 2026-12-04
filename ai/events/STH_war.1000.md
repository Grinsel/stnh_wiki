# Target Successfully Retrieved

- **Type:** Event
- **ID:** `STH_war.1000`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1000](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.1000)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Target Successfully Retrieved (text key `STH_war.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gamestersOfTriskelion1` ([image](https://www.stnewhorizons.org/pictures/gamestersOfTriskelion1.webp))
- **Source file:** `STH_war_events.txt`

## Description

Our fleet has successfully retrieved the target from the planet's surface.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
- Fleet flag *"flag_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned fleet:**
    - **Where:**
      - Fleet flag *"flag_ship"* is set
      - The leader exists
    - **The leader:**
      - Gain trait: **Doctor**
  - **Pick a random owned leader:**
    - **Where:**
      - Is the same as The previous scope
    - Set leader flag *"tagged"*
    - Remember this as target *"fleet_leader"*

## Options (1)

1. Make it so.

## Option 1 of 1: Make it so.

Button text key: `STH_war.22.a`

### Effects

- **Target "fleet leader":**
  - Gain trait: **Doctor**

## Flags set by this event

`tagged`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
