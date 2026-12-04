# Foreign Army Hindered

- **Type:** Event
- **ID:** `STH_espionage_mechanic.175`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.175](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.175)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Foreign Army Hindered (text key `STH_espionage_mechanic.175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The Undine infiltrator posing as \[From.GetGeneralTitle\] \[FromFromFrom.GetName\] is in place to reduce the effectiveness of the \[From.GetName\]'s armies on \[FromFrom.GetName\] as that world is bombarded.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- FROMFROMFROM exists
- **FROMFROM:**
  - **Not:** Has active modifier **Changeling Confusion**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - Apply modifier **"Changeling Confusion"** for 360 days

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_espionage_mechanic.175.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
