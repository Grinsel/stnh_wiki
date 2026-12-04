# The Ruling House Pledges Its Fleet

- **Type:** Event
- **ID:** `STH_klingon_houses.3063`
- **Listed in:** [Events > STH_klingon_houses](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-houses.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3063](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_houses&selectedEvent=STH_klingon_houses.3063)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_houses` (faction: klingon, category: misc, 88 events)
- **Title:** The Ruling House Pledges Its Fleet (text key `STH_klingon_houses.3063.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `kc_alliance_ship_room` ([image](https://www.stnewhorizons.org/pictures/kc_alliance_ship_room.webp))
- **Source file:** `STH_klingon_houses.txt`

## Description

\[event_target:klingon_ruling_house.GetName\] has placed its war fleet under the authority of the High Council. Its captains will fight under Imperial command until the conflict is resolved, seeking glory for their House and victory for the Empire.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set
- Target "klingon ruling house" exists
- **Target "klingon ruling house":**
  - Country flag *"klingon_ruling_house"* is set
  - Is Loyal Great House Country: **yes**

## Options (1)

1. For the glory of the House and the Empire.

## Option 1 of 1: For the glory of the House and the Empire.

Button text key: `STH_klingon_houses.3063.a`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
