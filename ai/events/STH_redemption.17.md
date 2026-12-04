# Redemption

- **Type:** Event
- **ID:** `STH_redemption.17`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.17](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.17)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Redemption (text key `STH_redemption.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_redemption1` ([image](https://www.stnewhorizons.org/pictures/redemption1.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Commander \[klingon_redemption_1_leader.GetName\] has successfully delivered Chancellor \[klingon_leader.GetName\] to their meeting with the Federation Flagship, now begins a hazardous situation for the Klingon Empire as a new ruler must be selected to guide them Empire through this new era.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"klingon_redemption_1_ship"*
- **The fleet:**
  - **The leader:**
    - Remember this as target *"klingon_redemption_1_leader"*
  - Set fleet flag *"klingon_redemption_1_fleet"*
  - Set Event Locked: **yes**
- **The owner:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Pick a random owned leader:**
      - **Where:**
        - Is the ruler
      - Remember this as target *"klingon_leader"*

## Options (1)

1. Let the Rite of Succession begin.

## Option 1 of 1: Let the Rite of Succession begin.

Button text key: `STH_redemption.17.a`

### Effects

- **The owner:**
  - **Start Situation:**
    - Type: Klingon Civil War.
  - ***Behind the scenes:***
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_star_empire"* is set
      - Trigger event [STH_redemption.18](https://www.stnewhorizons.org/ai/events/STH_redemption.18.md) after 3 days

### Triggers events

- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.18.md) (`STH_redemption.18`)

## Triggers (1)

Events this event fires:

- [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.18.md) (`STH_redemption.18`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.17.md) (`STH_redemption.17`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.17.md) (`STH_redemption.17`) <- **this event**
- depth 1: [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.18.md) (`STH_redemption.18`)
- depth 2: [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.19.md) (`STH_redemption.19`)

## Flags set by this event

`klingon_redemption_1_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
