# Inbound Message from Romulus

- **Type:** Event
- **ID:** `STH_dangerous_technology.27`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.27](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Inbound Message from Romulus (text key `STH_dangerous_technology.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

Federation Fools! We have seen your attempts to deceive us and continue the use of cloaking technology! This act of treachery will not be allowed to stand, you have one final chance to relinquish this technology or our Warbirds will take it from you by force!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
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

1. Reject the Request.
2. Issue an apology.

## Option 1 of 2: Reject the Request.

Button text key: `STH_dangerous_technology.27.a`

### Effects

- **Target "romulan star empire":**
  - Trigger event [STH_dangerous_technology.28](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`)

## Option 2 of 2: Issue an apology.

Button text key: `STH_dangerous_technology.27.b`

### Effects

- Remove country flag *"pegasus_interphase_cloak_exp"*
- Set country flag *"interphase_regected"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - Trigger event [STH_dangerous_technology.32](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) after 1 days

### Triggers events

- [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

### Flags set

`interphase_regected`

## Triggered By (1)

Events that fire this event:

- [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`) - via option 1 "Confront!"

## Triggers (2)

Events this event fires:

- [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`) - from option 1
- [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`) - from option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`)
- depth 1: [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`)
- depth 2: [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`)
- depth 3: [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`) <- **this event**
- depth 4: [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`)
- depth 4: [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

## Flags set by this event

`interphase_regected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
