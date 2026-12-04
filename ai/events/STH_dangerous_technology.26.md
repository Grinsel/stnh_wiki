# Urgent Message from the Tal Shiar

- **Type:** Event
- **ID:** `STH_dangerous_technology.26`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.26](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Urgent Message from the Tal Shiar (text key `STH_dangerous_technology.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

Praetor! I bring you an urgent update from one of our ships monitoring Federation space, it appears that the humans have been developing a secret cloaking device, which would surpass even our own cloaking tech directly against the treaty signed at Algeron!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Has trait **Tal Shiar Operative** OR Has trait **Zhat Vash Operative**
  - Remember this as target *"romulan_talshiar_leader"*

## Options (2)

1. Confront!
2. We will let this pass.

## Option 1 of 2: Confront!

Button text key: `STH_dangerous_technology.26.a`

### Effects

- **Target "united federation of planets":**
  - Trigger event [STH_dangerous_technology.27](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x2)** if Is at peace
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: Event Target:United Federation Of Planets
    - Level: fewer than neutral

### Triggers events

- [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`)

## Option 2 of 2: We will let this pass.

Button text key: `STH_dangerous_technology.26.b`

## Triggered By (1)

Events that fire this event:

- [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`) - via option 1 "Wait for Romulan Response."

## Triggers (1)

Events this event fires:

- [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`)
- depth 1: [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`)
- depth 2: [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`) <- **this event**
- depth 3: [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`)
- depth 4: [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`)
- depth 4: [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
