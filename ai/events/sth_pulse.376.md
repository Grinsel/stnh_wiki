# sth_pulse.376

- **Type:** Event
- **ID:** `sth_pulse.376`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.376](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.376)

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

- Is not an Assimilator
- Is Undine Empire: **no**
- Is not primitive
- Has researched **Synthetic Dilithium Processing**
- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - Has building **Administration Complex**
    - Free Building Slots: more than 1
    - **None of these:**
      - Has building **Primitive Synthetic Dilithium Manufactury**
      - Has building **Gamma-Radiation Synthetic Dilithium Manufactury**
      - Has building **Piezoelectric Synthetic Dilithium Manufactury**
  - Build: **Primitive Synthetic Dilithium Manufactury**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
