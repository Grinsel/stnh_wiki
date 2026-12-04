# Unusual white nebula detected

- **Type:** Event
- **ID:** `STH_lonely_among_us.2`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.2](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Unusual white nebula detected (text key `STH_lonely_among_us.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong3` ([image](https://www.stnewhorizons.org/pictures/lonely_among3.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

A white nebula-like phenomenon has appeared all of a sudden in \[lonely_among_us.Solar_System.GetName\] system. Although the nebula seems to pose no particular danger for our operations in the system it is recommended to send a science ship to explore this unusual phenomenon.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"lonely_among_us"*
- **Random System Within Border:**
  - **Where:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the same as The root scope -> The capital planet
  - Remember this as target *"lonely_among_us"*
- **Create Ambient Object:**
  - Type: Sth Denorios Belt
  - Location: Event Target:Lonely Among Us
- **Last Created Ambient Object:**
  - Remember this as target *"lonely_among_us_target"*
  - Set Ambient Object Flag: Lonely Among Us Nebula
- Set country flag *"lonely_among_us_lanched"*

## Options (1)

1. Prepare an investigation mission.

## Option 1 of 1: Prepare an investigation mission.

Button text key: `STH_lonely_among_us.2.a`

### Effects

- **Enable special project:**
  - Name: White nebula investigation
  - Owner: Root
  - Location: Event Target:Lonely Among Us Target

## Triggered By (1)

Events that fire this event:

- [`STH_lonely_among_us.1`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_lonely_among_us.1`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_lonely_among_us.1`](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.1.md)
- depth 1: [Unusual white nebula detected](https://www.stnewhorizons.org/ai/events/STH_lonely_among_us.2.md) (`STH_lonely_among_us.2`) <- **this event**

## Flags set by this event

`lonely_among_us`, `lonely_among_us_lanched`, `lonely_among_us_nebula`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
