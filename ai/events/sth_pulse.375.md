# sth_pulse.375

- **Type:** Event
- **ID:** `sth_pulse.375`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.375](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.375)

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

- Is an Assimilator empire
- Has researched **Synthetic Dilithium Processing**
- Is AI-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - Is a colony
    - Free Building Slots: more than 1
    - **None of these:**
      - Has building **Fusion Reactors**
      - Has building **Power Hub**
      - Has building **Planetary Power Grid**
      - Has building **Central Energy Complex**
      - Has building **Naval Supply Depot**
  - **If the following is true:**
    - Free Building Slots: more than 1
    - **None of these:**
      - Has building **Fusion Reactors**
      - Has building **Power Hub**
      - Has building **Planetary Power Grid**
      - Has building **Central Energy Complex**
  - **Then do:**
    - Build: **Fusion Reactors**
  - **If the following is true:**
    - Free Building Slots: more than 1
    - Has deposit **Strategic Location**
    - **Not:** Has building **Naval Supply Depot**
  - **Then do:**
    - Build: **Naval Supply Depot**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
