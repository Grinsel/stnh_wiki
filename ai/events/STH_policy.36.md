# Diplomatic Rejection

- **Type:** Event
- **ID:** `STH_policy.36`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.36](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Diplomatic Rejection (text key `STH_policy.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Attention \[Root.GetRulerTitle\] \[Root.GetRulerName\], we have heard your plea to meet with us to end our ongoing rivalry.

Consider your offer refused, we see no need to change the nature of our relationship.

Be pleased that we do not worsen the relationship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"poorRival"*

## Options (1)

1. How dare you?!

## Option 1 of 1: How dare you?!

Button text key: `STH_policy.36.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards FROM

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
