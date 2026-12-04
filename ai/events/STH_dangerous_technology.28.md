# Federation Reject Our Demand!

- **Type:** Event
- **ID:** `STH_dangerous_technology.28`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.28](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Federation Reject Our Demand! (text key `STH_dangerous_technology.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

The Federation no longer considers itself bound by the restrictive measures of the Treaty of Algeron! The Interphase technology does not fall into the agreed cloaking technology ban, and so we will not cower to your demands...

Send your warbirds and we will return them in pieces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"fed_leader"*

## Options (2)

1. Then it is war!
2. We cannot afford a war right now.

## Option 1 of 2: Then it is war!

Button text key: `STH_dangerous_technology.28.a`

### Effects

- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 360`
- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Revenge

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 2 of 2: We cannot afford a war right now.

Button text key: `STH_dangerous_technology.28.b`

## Triggered By (1)

Events that fire this event:

- [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`) - via option 1 "Reject the Request."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`)
- depth 1: [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`)
- depth 2: [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`)
- depth 3: [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`)
- depth 4: [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`) <- **this event**
- depth 4: [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
