# Interphase Cloaking

- **Type:** Event
- **ID:** `STH_dangerous_technology.24`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.24](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.24)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Interphase Cloaking (text key `STH_dangerous_technology.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_childGenius` ([image](https://www.stnewhorizons.org/pictures/childGenius.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

The field test onboard the \[Root.GetName\] has been a success, with the \[Root.GetName\] phasing through the object, without being detected by conventional scanners.

The successful field test revealed issues with the plasma relays due to the interphase technology, however due to the skill of the crew, the \[Root.GetName\] managed to overcome the issue. With this data it will allow our engineers to correct the design for actual use.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dangerous_technology.24.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - Set country flag *"pegasus_interphase_cloak_exp"*
  - ***Behind the scenes:***
    - **If the following is true:**
      - **The owner:**
        - Is Cloaking Allowed: **no**
    - **Then do:**
      - **Randomly choose one of:**
        - **50:**
          - Trigger event [STH_dangerous_technology.25](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) after 1 days
        - **0:**

### Triggers events

- [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`)

### Flags set

`pegasus_interphase_cloak_exp`

## Triggers (1)

Events this event fires:

- [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Interphase Cloaking](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.24.md) (`STH_dangerous_technology.24`) <- **this event**
- depth 1: [Romulan Warbird Spotted!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.25.md) (`STH_dangerous_technology.25`)
- depth 2: [Urgent Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.26.md) (`STH_dangerous_technology.26`)
- depth 3: [Inbound Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.27.md) (`STH_dangerous_technology.27`)
- depth 4: [Federation Reject Our Demand!](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.28.md) (`STH_dangerous_technology.28`)
- depth 4: [Romulans Backdown](https://www.stnewhorizons.org/ai/events/STH_dangerous_technology.32.md) (`STH_dangerous_technology.32`)

## Flags set by this event

`pegasus_interphase_cloak_exp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
