# Offer to be Integrated

- **Type:** Event
- **ID:** `STH_warpcapable.83`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.83](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.83)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Offer to be Integrated (text key `STH_warpcapable.83.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

Representatives of \[From.GetName\] has approached us and now wishes to integrate our small nation into theirs; the choice is ours.

## Options (2)

1. Begin Membership Journey.
2. Reject Membership.

## Option 1 of 2: Begin Membership Journey.

Button text key: `theFederation.113.a`

### Effects

- *Log: "\[This.GetName\] Accepts \[From.GetName\]"*
- **From:**
  - Trigger event [STH_warpcapable.85](https://www.stnewhorizons.org/ai/events/STH_warpcapable.85.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x4.5)** if
  - **The source:**
    - Is Xenophile
  - Is Xenophile
- **More likely (x4.5)** if
  - **The source:**
    - Is Xenophile
  - Is Egalitarian
- **Less likely (x0.5)** if Is Xenophobe
- **Blocked** if Country flag *"federation_founder"* is set
- **Less likely (x0.5)** if Has Ai Personality: Federation Builders
- **More likely (x2)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"pathetic"}\]
- Factor 1 if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"inferior"}\]
- **Less likely (x0.5)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"equivalent"}\]
- **Blocked** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"superior"}\]
- **Blocked** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"overwhelming"}\]

### Triggers events

- [Offer Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.85.md) (`STH_warpcapable.85`)

## Option 2 of 2: Reject Membership.

Button text key: `theFederation.113.b`

### Effects

- *Log: "\[This.GetName\] Rejects \[From.GetName\]"*
- ***Behind the scenes:***
  - Set country flag *"federation_membership_fail_cooldown"* (10 years)
- **From:**
  - Trigger event [STH_warpcapable.84](https://www.stnewhorizons.org/ai/events/STH_warpcapable.84.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **Less likely (x0.5)** if Is Xenophile
- **More likely (x1.5)** if Is Xenophobe
- **More likely (x1.5)** if
  - **Opinion Level:**
    - Who: From
    - Level: Terrible
- **More likely (x1.25)** if
  - **Opinion Level:**
    - Who: From
    - Level: Poor

### Triggers events

- [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_warpcapable.84.md) (`STH_warpcapable.84`)

### Flags set

`federation_membership_fail_cooldown`

## Triggers (2)

Events this event fires:

- [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_warpcapable.84.md) (`STH_warpcapable.84`) - from option 2
- [Offer Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.85.md) (`STH_warpcapable.85`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Offer to be Integrated](https://www.stnewhorizons.org/ai/events/STH_warpcapable.83.md) (`STH_warpcapable.83`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Offer to be Integrated](https://www.stnewhorizons.org/ai/events/STH_warpcapable.83.md) (`STH_warpcapable.83`) <- **this event**
- depth 1: [Offer Rejected](https://www.stnewhorizons.org/ai/events/STH_warpcapable.84.md) (`STH_warpcapable.84`)
- depth 1: [Offer Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.85.md) (`STH_warpcapable.85`)

## Flags set by this event

`federation_membership_fail_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
