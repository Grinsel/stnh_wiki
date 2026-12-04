# Bonus Analysis: Experience

- **Type:** Event
- **ID:** `STH_borg_operation.5001`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.5001](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Bonus Analysis: Experience (text key `STH_borg_operation.5001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgFutureDrone5` ([image](https://www.stnewhorizons.org/pictures/borgFutureDrone5.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

Analysis of assimilated data has revealed a potentially useful memory engram. This knowledge could expedite one of our operations in \[From.Target.GetBorgSpecies\] territory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_op_minor_assimilated_knowledge"* (600 days)

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

### Effects

- **The source:**
  - **Create espionage asset:**
    - Type: Distinctive Experience

## Flags set by this event

`recent_op_minor_assimilated_knowledge`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
