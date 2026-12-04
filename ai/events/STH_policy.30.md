# Update from Conference

- **Type:** Event
- **ID:** `STH_policy.30`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.30](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Update from Conference (text key `STH_policy.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

\[Root.GetRulerTitle\] I am pleased to report that the conference between our world and \[poorRelationEvent.GetName\] has been a success, with both sides making positive strides towards improving communications and trust.

Whilst there maybe some ways to go before the relationship can be considered friendly, this is a significant step forward in our relations.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"STH_policy_30_leader"* is set
  - Remember this as target *"STH_policy_29_leader"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRelationEvent"* is set
  - Remember this as target *"poorRelationEvent"*

## Options (1)

1. Good Work.

## Option 1 of 1: Good Work.

Button text key: `STH_policy.30.a`

### Effects

- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:PoorRelationEvent
- Apply opinion modifier *"opinion_large_boost"* towards Target "poorRelation"
- **Pick a random country:**
  - **Where:**
    - Country flag *"poorRelationEvent"* is set
  - Apply opinion modifier *"opinion_successful_conference"* towards The root scope
  - **Add Trust:**
    - `amount = 50`
    - Who: Root

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
