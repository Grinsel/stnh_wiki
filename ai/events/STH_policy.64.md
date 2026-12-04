# Truce Established

- **Type:** Event
- **ID:** `STH_policy.64`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.64](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.64)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Truce Established (text key `STH_policy.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We have listened to your representatives and we agree that peace is in the best interest of both our worlds at this point in time and we will sign a short-term truce and ensure that no hostilities erupt between our forces whilst this truce is in effect.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"playerTruceCountry_rival_selected"* is set
  - Remember this as target *"playerTruceCountry_rival_selected"*

## Options (1)

1. Truce Established.

## Option 1 of 1: Truce Established.

Button text key: `STH_policy.64.a`

### Effects

- **Set Truce:**
  - **Target:** event_target:playerTruceCountry_rival_selected
  - Type: War
- **Target "playerTruceCountry rival selected":**
  - **Set Truce:**
    - **Target:** root
    - Type: War
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"playerTruceCountry_rival_selected"* is set
    - Remove country flag *"playerTruceCountry_rival_selected"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
