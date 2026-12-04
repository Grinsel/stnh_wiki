# Romulan Warbird Spotted!

- **Type:** Event
- **ID:** `STH_dangerous_technology.25`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.25](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Romulan Warbird Spotted! (text key `STH_dangerous_technology.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

It appears our efforts to recover the Interphase Cloak have been spotted by a spying-cloaked Romulan Warbird.

It is now inevitable that the Romulan Star Empire is aware of our attempts to circumvent the cloaking ban treaty, we must now await the response from Romulus.

## Options (1)

1. Wait for Romulan Response.

## Option 1 of 1: Wait for Romulan Response.

Button text key: `STH_dangerous_technology.25.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_dangerous_technology.26](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) after 1 days

### Triggers events

- [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`)

## Triggered By (1)

Events that fire this event:

- [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`) - via option 1 "Excellent."

## Triggers (1)

Events this event fires:

- [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`)
- depth 1: [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`) <- **this event**
- depth 2: [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`)
- depth 3: [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`)
- depth 4: [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`)
- depth 4: [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
