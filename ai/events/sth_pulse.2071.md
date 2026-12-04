# sth_pulse.2071

- **Type:** Event
- **ID:** `sth_pulse.2071`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2071](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2071)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **Not:** Country flag *"sth_repair_refresh_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_repair_refresh_cooldown"* (30 days)
- **Every Owned Starbase:**
  - **The star system:**
    - Refresh Repair Services: **yes**
- **Every Owned Megastructure:**
  - **Where:**
    - Is Shipbuilding Megastructure: **yes**
  - **The star system:**
    - Refresh Repair Services: **yes**

## Flags set by this event

`sth_repair_refresh_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
