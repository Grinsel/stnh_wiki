# Special Project Completed

- **Type:** Event
- **ID:** `anomaly.5004`
- **Listed in:** [Events > anomaly](groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5004](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5004)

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

Science Officer \[Root.GetLeaderName\] has finished supervising the relocation of the Dathnak to their new home. A convoy of civilian freighters equipped with massive pressurized gas tanks ferried the gaseous beings across space and deposited them into the gas giant's atmosphere. Their ancient transmitter and scanner array were also brought along.

## Options (1)

1. Hail them.

## Option 1 of 1: Hail them.

Button text key: `anomaly.5004.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [anomaly.5006](anomaly.5006.md)
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Baldarak
    - **Set Surveyed:**
      - Surveyed: **yes**
      - Surveyor: Root.Owner
    - Rename to **"NAME Baldarak"**
    - Apply modifier **"Dathnak Capital"** for -1 days
    - Clear Deposits: **yes**
    - **If the following is true:**
      - Has Mining Station: **yes**
    - **Then do:**
      - **Mining Station:**
        - Dismantle: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baldarak
  - Set Deposit: Ancient Ruins

### Triggers events

- [Incoming Transmission](anomaly.5006.md) (`anomaly.5006`)

## Triggers (1)

Events this event fires:

- [Incoming Transmission](anomaly.5006.md) (`anomaly.5006`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](anomaly.5004.md) (`anomaly.5004`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](anomaly.5004.md) (`anomaly.5004`) <- **this event**
- depth 1: [Incoming Transmission](anomaly.5006.md) (`anomaly.5006`)

---

[Events index](index.md) | [All areas](../index.md)
