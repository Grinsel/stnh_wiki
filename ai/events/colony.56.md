# Victory on \[From.From.GetName\]!

- **Type:** Event
- **ID:** `colony.56`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.56](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Victory on \[From.From.GetName\]! (text key `colony.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `colony_events.txt`

## Description

Our forces have managed to drive the subterranean aliens on \[From.From.GetName\] back into their underground lairs, and they are contained for the moment. This is a temporary solution, however, and it is only a matter of time before they break out onto the surface again.

We need to strike at them below ground, and our strategists have devised a new attack plan. It has been added to the Situation Log.

## Trigger Conditions

The event can only fire if:

- Country flag *"subterranean_invasion_country"* is set
- **Not:** Country flag *"subterraneans_defeated_once"* is set
- **FROMFROM:**
  - Has Carrier Flag: Subterranean Invasion Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"subterranean_invasion_country"*
- Set country flag *"subterraneans_defeated_once"*
- **FROMFROM:**
  - Set Carrier Flag: Seismic Disturbance War
  - Remove planet flag *"subterranean_invasion_planet"*
  - ***Behind the scenes:***
    - **Randomly choose one of:**
      - **25:**
        - **Carrier Event:**
          - Id: Colony.60
          - `days = 30`
          - +10
      - **25:**
        - **Carrier Event:**
          - Id: Colony.61
          - `days = 30`
          - +10
      - **25:**
        - **Carrier Event:**
          - Id: Colony.62
          - `days = 30`
          - +10
      - **25:**
        - **Carrier Event:**
          - Id: Colony.63
          - `days = 30`
          - +10

## Options (1)

1. We need to solve this problem for good.

## Option 1 of 1: We need to solve this problem for good.

Button text key: `colony.56.a`

### Effects

- **Enable special project:**
  - Name: Destroy Subterranean Civilization
  - Location: FROMFROM
  - Owner: ROOT

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_colony_defenders_win`

## Flags set by this event

`subterraneans_defeated_once`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
