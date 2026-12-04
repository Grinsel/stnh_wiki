# Diplomatic Conference Concluded

- **Type:** Event
- **ID:** `STH_policy.39`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.39](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Diplomatic Conference Concluded (text key `STH_policy.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Our rivals have stormed away from the conference in fury it appears the conference has not ended well and the relationship has gotten worse!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"STH_policy_37_leader"* is set
  - Remember this as target *"STH_policy_37_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRelationEvent"* is set
  - Remember this as target *"poorRelationEvent"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Add Trust:**
  - `amount = -50`
  - Who: Event Target:PoorRelationEvent
- Apply opinion modifier *"opinion_insult"* towards Target "poorRelation"
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRelationEvent"* is set
  - Apply opinion modifier *"opinion_failed_conference"* towards The root scope
  - **Add Trust:**
    - `amount = -150`
    - Who: Root
  - Remove country flag *"poorRelationEvent"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
