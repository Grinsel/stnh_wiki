# Distress call received

- **Type:** Event
- **ID:** `STH_militaryship.175`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.175](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.175)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Distress call received (text key `STH_militaryship.175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

It was immediately clear on investigating our damaged ship that this was work of dastardly pirates operating clandestinely within our borders who have attempted to use the distress call as an opportunity to ambush our forces. We must make short work of these pirate vessels and track down their base of operations to end this threat for good. But first we must defend ourselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ship_in_distress"* is set
  - Set Disabled: **no**
  - **The fleet:**
    - Set Event Locked: **no**
  - Remove ship flag *"ship_in_distress"*
- **Random Controlled Planet:**
  - **Where:**
    - Is not a colony
    - Planet class is **Class D (Asteroid)**
  - Remember this as target *"pirate_hideout_1"*
  - **The planet:**
    - Set Carrier Flag: Pirate Hideout 1
- **Create a new country:**
  - Name: NAME Pirates
  - Type: Pirate
  - Auto Delete: **no**
  - Species: Event Target:NausicaanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Zoological
      - File: Flag Zoological 8.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - **Ethos:**
    - Ethic: Fanatic Militarist
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"militaryMission_pirate_country"*
  - Remember this as target *"militaryMission_pirate_country"*
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Pirates Fleet 1
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "militaryMission pirate country"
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
  - **Set Location:**
    - **Target:** event_target:ship_in_distress
    - +100 Distance
    - Angle:
- **Create a new fleet:**
  - Name: Pirates Fleet 2
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "militaryMission pirate country"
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
  - **Set Location:**
    - **Target:** event_target:pirate_hideout_1
    - +100 Distance
    - Angle:

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Enable special project:**
  - Name: Investigate last known location of pirates
  - Location: Event Target:Pirate Hideout 1
  - Owner: Root

## Flags set by this event

`militaryMission_pirate_country`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
