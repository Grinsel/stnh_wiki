# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5008`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5008](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5008)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Special Project Completed (text key `PROJECT_COMPLETE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROMFROM`
- **Picture:** `GFX_evt_cargoship_caravan` ([image](https://www.stnewhorizons.org/pictures/cargoship_caravan.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

As before, a convoy of freighters was assembled to safely transport the Dathnak colonists inside pressurized gas tanks. After a brief journey, they successfully made planetfall on the gas giant which they have named "New Baldarak." A satellite was left in orbit to allow for long-range communication with Baldarak.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- ***Behind the scenes:***
  - **The owner:**
    - Set country flag *"new_baldarak_settled"*

## Options (1)

1. Make the most of it, Dathnak.

## Option 1 of 1: Make the most of it, Dathnak.

Button text key: `anomaly.5008.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New Baldarak
  - ***Behind the scenes:***
    - Rename to **"NAME New Baldarak"**
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: Root.Owner
    - Apply modifier **"Dathnak Colony"** for -1 days
    - Clear Deposits: **yes**
    - **If the following is true:**
      - Has Mining Station: **yes**
    - **Then do:**
      - **Mining Station:**
        - Dismantle: **yes**
  - Set Deposit: Ancient Ruins

## Flags set by this event

`new_baldarak_settled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
