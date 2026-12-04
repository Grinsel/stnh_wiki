# Borg Facility Successfully investigated

- **Type:** Event
- **ID:** `STH_borg.9003`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9003](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** Borg Facility Successfully investigated (text key `STH_borg.9003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_mechanics_events.txt`

## Description

\[borg_facility_leader.GetName\] has reported back from their assignment on the derelict Borg facility with positive news, they have successfully managed to tap into a fraction of the Collectives database and download terrabytes of valuable research information from under the nose of the Collective. The research crews are eager to leave the strange facility as soon as possible.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"borg_facility_leader"*

## Options (1)

1. Good Work.

## Option 1 of 1: Good Work.

Button text key: `STH_borg.9003.a`

### Effects

- **The leader:**
  - +250 Add Experience
- **The owner:**
  - **Randomly choose one of:**
    - **10:**
      - **Add Stored Research:**
        - Type: Physics
        - `amount = 500`
    - **10:**
      - **Add Stored Research:**
        - Type: Society
        - `amount = 500`
    - **10:**
      - **Add Stored Research:**
        - Type: Engineering
        - `amount = 500`
    - **2:**
      - Add Relic: Borg Hull Fragment
    - **1:**
      - Add Relic: Assimilated Tribble

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
