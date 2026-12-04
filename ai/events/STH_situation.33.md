# Internal Security Report

- **Type:** Event
- **ID:** `STH_situation.33`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.33](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.33)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Internal Security Report (text key `STH_situation.33.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Starfleet Security Incident: We regret to inform you that we appear to have suffered a suspicious act of sabotage against one of our bases, resulting in a significant setback to operations in that sector. Our security footage appeared to capture a strange 'shimmering' on the image before the bomb detonated, but this has left our security experts puzzled.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Situation Dominion War Dispute

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Intel Leader: **yes**
    - Remember this as target *"security_leader"*

## Options (1)

1. How could this have happened?

## Option 1 of 1: How could this have happened?

Button text key: `STH_situation.32.a`

### Effects

- **The owner:**
  - **Target "security leader":**
    - +100 Add Experience
  - **Random Owned Starbase:**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - **The star system:**
          - Star flag *"idran_system"* is set
    - **If the following is true:**
      - **Count Starbase Modules:**
        - Type: Shipyard
        - Count: at least 1
    - **Then do:**
      - Espionage Sabotage Starbase Module: **yes**
    - **Otherwise, if:**
      - Has Nonshipyard Starbase Buildings: **yes**
    - **Then do:**
      - Espionage Sabotage Starbase Building: **yes**
- +10 Add Situation Progress

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
