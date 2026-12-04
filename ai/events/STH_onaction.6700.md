# STH_onaction.6700

- **Type:** Event
- **ID:** `STH_onaction.6700`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6700](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.6700)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- starbase exists
- **The owner:**
  - Is an Assimilator empire
- **Starbase:**
  - **Any one of:**
    - Has Starbase Module: Shipyard Utopia
    - Has Starbase Module: Hangar Bay Car
    - Has Starbase Module: Hangar Bay Dom
    - Has Starbase Module: Hangar Bay Rom
    - Has Starbase Module: Hangar Bay Kdf
    - Has Starbase Module: Trading Hub
    - Has Starbase Module: Module Shield Undine
    - Has Starbase Building: Hydroponics Bay
    - Has Starbase Building: Hydroponics Bay Brunali
    - Has Starbase Building: Offworld Trading Company

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Starbase:**
  - **If the following is true:**
    - Has Starbase Size: Starbase (Level I)
  - **Then do:**
    - Set starbase size: **Outpost**
    - Set starbase size: **Starbase (Level I)**
  - **If the following is true:**
    - Has Starbase Size: Starbase (Level III)
  - **Then do:**
    - Set starbase size: **Starbase (Level II)**
    - Set starbase size: **Starbase (Level III)**
  - **If the following is true:**
    - Has Starbase Size: Starbase (Level II)
  - **Then do:**
    - Set starbase size: **Starbase (Level I)**
    - Set starbase size: **Starbase (Level II)**
  - **If the following is true:**
    - Has Starbase Size: Starbase (Level IV)
  - **Then do:**
    - Set starbase size: **Starbase (Level III)**
    - Set starbase size: **Starbase (Level IV)**
  - **If the following is true:**
    - Has Starbase Module: Shipyard Utopia
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Shipyard Utopia
  - **If the following is true:**
    - Has Starbase Module: Hangar Bay Car
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Hangar Bay Car
  - **If the following is true:**
    - Has Starbase Module: Hangar Bay Dom
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Hangar Bay Dom
  - **If the following is true:**
    - Has Starbase Module: Hangar Bay Rom
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Hangar Bay Rom
  - **If the following is true:**
    - Has Starbase Module: Hangar Bay Kdf
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Hangar Bay Kdf
  - **If the following is true:**
    - Has Starbase Module: Trading Hub
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Trading Hub
  - **If the following is true:**
    - Has Starbase Module: Module Shield Undine
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Module Shield Undine
  - **If the following is true:**
    - Has Starbase Module: Shipyard Undine
  - **Then do:**
    - **Remove Starbase Module:**
      - Module: Shipyard Undine
  - **If the following is true:**
    - Has Starbase Building: Hydroponics Bay
  - **Then do:**
    - **Remove Starbase Building:**
      - Building: Hydroponics Bay
  - **If the following is true:**
    - Has Starbase Building: Hydroponics Bay Brunali
  - **Then do:**
    - **Remove Starbase Building:**
      - Building: Hydroponics Bay Brunali
  - **If the following is true:**
    - Has Starbase Building: Offworld Trading Company
  - **Then do:**
    - **Remove Starbase Building:**
      - Building: Offworld Trading Company

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_starbase_transfer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
