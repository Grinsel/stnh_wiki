# City Havested by the Borg

- **Type:** Event
- **ID:** `STH_borg.6503`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6503](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.6503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** City Havested by the Borg (text key `STH_borg.6503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgAssimilation1` ([image](https://www.stnewhorizons.org/pictures/borgAssimilation1.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

The Borg have harvested the infrastructure from \[borg_scope_location.GatName\] and converted the people and resources into a new Borg vessel.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The source exists
- **Then do:**
  - **The source:**
    - Remember this as target *"borg_scope_location"*
- **Otherwise:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Borg Scope Location
    - Remember this as target *"borg_scope_location"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
