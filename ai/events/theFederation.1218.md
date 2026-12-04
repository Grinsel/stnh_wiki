# Ambush

- **Type:** Event
- **ID:** `theFederation.1218`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1218](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1218)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Ambush (text key `theFederation.1218.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_branch_office_orion` ([image](https://www.stnewhorizons.org/pictures/branch_office_orion.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

It appears the pirates operating from the Branch Office, have taken badly to being removed from their office and have deployed a pirate fleet to take revenge.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Ambush Planet
  - Remember this as target *"target_branch_office_world"*

## Options (1)

1. Red Alert!

## Option 1 of 1: Red Alert!

Button text key: `theFederation.1218.a`

### Effects

- **Create a new country:**
  - Name: Pirates
  - Type: Pirate
  - Name List: PRT1
- **The newly created country:**
  - Set country flag *"pirate_rebel_country"*
  - Remember this as target *"pirate_rebel_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
  - Name: Pirate Fleet
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "pirate rebel country"
    - Set fleet flag *"pirate_rebel_country"*
    - Remember this as target *"pirate_rebel_country"*
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: Yridian Destroyer
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: NAME Pirate Galleon
    - **Create a new ship:**
      - Name:
      - Design: Miradorn Raider
    - **Create a new ship:**
      - Name:
      - Design: Amarie Cruiser
    - **Create a new ship:**
      - Name:
      - Design: Amarie Cruiser
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:target_branch_office_world
    - +30 Distance
    - Angle:

### Flags set

`pirate_rebel_country`

## Triggered By (1)

Events that fire this event:

- [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1217.md) (`theFederation.1217`) - via option 1 "Success."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1217.md) (`theFederation.1217`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1217.md) (`theFederation.1217`)
- depth 1: [Ambush](https://www.stnewhorizons.org/ai/events/theFederation.1218.md) (`theFederation.1218`) <- **this event**

## Flags set by this event

`pirate_rebel_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
