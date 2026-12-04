# Exfiltrated Changeling

- **Type:** Event
- **ID:** `STH_dominion_flavour.1082`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1082](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1082)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Exfiltrated Changeling (text key `STH_dominion_flavour.1082.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_groundBattle1` ([image](https://www.stnewhorizons.org/pictures/groundBattle1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The Changeling infiltrator posing as \[From.GetGeneralTitle\] \[FromFromFrom.GetName\] has been successfully exfiltrated from \[FromFromFrom.GetHerHis\] post in the \[From.GetName\] while we bombard \[FromFrom.GetName\]. In addition, several kiloquads of \[From.GetName\] data has been stolen from the \[From.GetName\] strategic archives.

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

Button text key: `STH_dominion_flavour.1082.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
