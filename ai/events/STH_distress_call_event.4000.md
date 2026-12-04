# Distress Call

- **Type:** Event
- **ID:** `STH_distress_call_event.4000`
- **Listed in:** [Events > STH_distress_call_event](https://www.stnewhorizons.org/ai/events/groups/sth-distress-call-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4000](https://www.stnewhorizons.org/events.html?namespace=STH_distress_call_event&selectedEvent=STH_distress_call_event.4000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_distress_call_event` (faction: generic, category: misc, 43 events)
- **Title:** Distress Call (text key `STH_distress_call_event.4000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:ambushLocationDistress`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_distress_call_event.txt`

## Description

Having reached the location of the distress call it appears that we have run into an ambush, a group of pirates have lured us to a freighter and are now heading in the direction of our ships with weapons ready.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"distress_call_ambushed"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: DistressLocation
  - Remember this as target *"ambushLocationDistress"*
- **Create a new country:**
  - Name: NAME Pirates
  - Type: Pirate
  - Name List: PRT1
- **The newly created country:**
  - Set country flag *"ambush_pirates_country"*
  - Remember this as target *"ambush_pirates_01"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **yes**
    - Is Boss: **yes**
  - Name: NAME Pirates
  - **Effect:**
    - +100 Set Aggro Range
    - Set Fleet Stance: Aggressive
    - Set Aggro Range Measure From: Self
    - Transfer ownership to: Target "ambush pirates 01"
    - Set fleet flag *"ambush_pirates_fleet"*
    - Remember this as target *"ambush_pirates"*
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
- **The newly created fleet:**
  - **Set Location:**
    - **Target:** event_target:ambushLocationDistress
    - +100 Distance
    - Angle:

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_distress_call_event.4000.a`

## Flags set by this event

`ambush_pirates_country`, `ambush_pirates_fleet`, `distress_call_ambushed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
