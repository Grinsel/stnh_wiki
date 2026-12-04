# \[bozemanShip.GetName\] has vanished!

- **Type:** Event
- **ID:** `STH_cause_effect.103`
- **Listed in:** [Events > STH_cause_effect](https://www.stnewhorizons.org/ai/events/groups/sth-cause-effect.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.103](https://www.stnewhorizons.org/events.html?namespace=STH_cause_effect&selectedEvent=STH_cause_effect.103)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cause_effect` (faction: generic, category: anomaly, 23 events)
- **Title:** \[bozemanShip.GetName\] has vanished! (text key `STH_cause_effect.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_causeEffect.txt`

## Description

We have lost contact with \[bozemanShip.GetName\] whilst they were investigating an unusual anomaly, The last report from \[bozemanAdmiral.GetName\] seemed to suggest that there was an unusually high amount of Chroniton readings in the area.

A team sent to investigate was unable to find any sign of the \[bozemanShip.GetName\] or the anomaly they were sent to investigate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"bozemanShip"*
- **The fleet:**
  - **The leader:**
    - Remember this globally as target *"bozemanAdmiral"*
    - Exile leader as: bozemanAdmiral

## Options (1)

1. This is a mystery.

## Option 1 of 1: This is a mystery.

Button text key: `STH_cause_effect.103.a`

### Effects

- Delete Ship: This
- **The owner:**
  - Set country flag *"cause_effect_part_2"*

### Flags set

`cause_effect_part_2`

## Flags set by this event

`cause_effect_part_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
