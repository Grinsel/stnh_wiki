# sth_pulse.2020

- **Type:** Event
- **ID:** `sth_pulse.2020`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2020](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.2020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_pulse_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"voth_theocracy"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"hurq_stagnancy"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"metron_consortium"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"iconian_empire"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"first_federation"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"qomar_planetary_alliance"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"vau_nakat_order"* is set
  - Remove Fallen Empire Comms: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"cytherian_enlightenment"* is set
  - Remove Fallen Empire Comms: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
