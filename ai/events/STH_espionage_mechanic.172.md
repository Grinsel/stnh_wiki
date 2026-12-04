# Undine Agent Recovered

- **Type:** Event
- **ID:** `STH_espionage_mechanic.172`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.172](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.172)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** Undine Agent Recovered (text key `STH_espionage_mechanic.172.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_espionage_mechanic.txt`

## Description

The Undine infiltrator posing as \[From.GetGeneralTitle\] \[FromFromFrom.GetName\] has been successfully extracted from \[FromFromFrom.GetHerHis\] post in the \[From.GetName\] while we bombard \[FromFrom.GetName\]. In addition, several kiloquads of \[From.GetName\] data has been stolen from the \[From.GetName\] their databanks.

## Trigger Conditions

The event can only fire if:

- FROMFROM exists
- FROMFROMFROM exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - Root Get Army Exfiltration Bonus: **yes**
  - **Kill leader:**
    - Show Notification: **no**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_espionage_mechanic.172.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
