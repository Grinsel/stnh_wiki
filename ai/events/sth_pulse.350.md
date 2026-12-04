# sth_pulse.350

- **Type:** Event
- **ID:** `sth_pulse.350`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.350](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.350)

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

- Global flag *"static_pop_spawn_on"* is set
- Country type is **Static Primitive** OR Country type is **Static MinorRace**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Static Primitive**
  - **The capital planet:**
    - **If the following is true:**
      - Free housing: more than 0
    - **Then do:**
      - **Create Pop Group:**
        - Species: Owner Main Species
      - **Create Pop Group:**
        - Species: Owner Main Species
      - **Create Pop Group:**
        - Species: Owner Main Species
- **Pick a random country:**
  - **Where:**
    - Country type is **Static MinorRace**
  - **The capital planet:**
    - **If the following is true:**
      - Free housing: more than 0
    - **Then do:**
      - **Create Pop Group:**
        - Species: Owner Main Species
      - **Create Pop Group:**
        - Species: Owner Main Species
      - **Create Pop Group:**
        - Species: Owner Main Species

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
