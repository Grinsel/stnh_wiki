# nomads.20

- **Type:** Event
- **ID:** `nomads.20`
- **Listed in:** [Events > nomads](https://www.stnewhorizons.org/ai/events/groups/nomads.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.20](https://www.stnewhorizons.org/events.html?namespace=nomads&selectedEvent=nomads.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `nomads` (faction: generic, category: misc, 10 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `nomads_events_1.txt`

## Trigger Conditions

The event can only fire if:

- Is Nomadic: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Start Situation:**
  - Type: Operational Reserves
- **For every owned fleet:**
  - Move Nomadic Fleet To Random System Planet Effect: **yes**
- **If the following is true:**
  - The capital planet exists
- **Then do:**
  - **The capital planet -> The star system:**
    - **Random System Planet:**
      - **Where:**
        - Has Carrier Flag: Delete Me Planet
      - Remove planet: yes

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
