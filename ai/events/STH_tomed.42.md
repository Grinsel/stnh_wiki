# Now they see us...

- **Type:** Event
- **ID:** `STH_tomed.42`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.42](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** Now they see us... (text key `STH_tomed.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Our time and efforts have finally paid off, we have unlocked the secrets of cloaking technology, which is now available to complete via the research screen.

## Trigger Conditions

The event can only fire if:

- Is Cloaking Allowed: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this globally as target *"fed_science_leader"*

## Options (1)

1. Now they dont...

## Option 1 of 1: Now they dont...

Button text key: `STH_tomed.42.a`

### Effects

- **If the following is true:**
  - Has First Contact Dlc: **yes**
- **Then do:**
  - Add Research Option: Holographic Projection Grid
  - **Add Tech Progress:**
    - Tech: Holographic Projection Grid
    - +0.99 Progress
- **If the following is true:**
  - Has First Contact Dlc: **no**
- **Then do:**
  - Add Research Option: Holographic Projection Grid
  - **Add Tech Progress:**
    - Tech: Holographic Projection Grid
    - +0.99 Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
