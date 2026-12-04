# Truce Rejected

- **Type:** Event
- **ID:** `STH_policy.65`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.65](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.65)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Truce Rejected (text key `STH_policy.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We have listened to your representatives and we do not agree that peace is in the best interest of both our worlds at this point in time. This proposal is too restrictive and we are not inclined to offer you assurances that our forces will not defeat you in combat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"playerTruceCountry_rival_selected"* is set
  - Remember this as target *"playerTruceCountry_rival_selected"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "playerTruceCountry rival selected"
- **Target "playerTruceCountry rival selected":**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"playerTruceCountry_rival_selected"* is set
    - Remove country flag *"playerTruceCountry_rival_selected"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
