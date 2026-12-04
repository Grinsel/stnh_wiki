# Diplomatic Conference Concluded

- **Type:** Event
- **ID:** `STH_policy.38`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.38](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.38)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Diplomatic Conference Concluded (text key `STH_policy.38.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Sirs, we can report back that our diplomatic team has just exited from their meeting with our rivals with positive news, both sides have agreed to put aside past issues and look to forge a better future.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"STH_policy_37_leader"* is set
  - Remember this as target *"STH_policy_37_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRivalEvent"* is set
  - Remember this as target *"poorRivalEvent"*

## Options (1)

1. Excellent Work.

## Option 1 of 1: Excellent Work.

Button text key: `STH_policy.38.a`

### Effects

- **Add Trust:**
  - `amount = 75`
  - Who: Event Target:PoorRivalEvent
- Apply opinion modifier *"opinion_successful_conference"* towards Target "poorRival"
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRivalEvent"* is set
  - Apply opinion modifier *"opinion_successful_conference"* towards The root scope
  - End Rivalry: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
