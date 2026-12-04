# Cloak Ship Detected

- **Type:** Event
- **ID:** `STH_redemption.64`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.64](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.64)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Cloak Ship Detected (text key `STH_redemption.64.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_tachyon` ([image](https://www.stnewhorizons.org/pictures/tachyon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The fleet continued to scan the border for any sign of ships attempting to cross the border, suddenly one of the ships broke formation and fired a volley of low-yield torpedoes into a seemingly empty section of space.

All of a sudden a shimmer and energy spike is seen on viewers, this can only be a cloak fleet attempting to break the border blockade!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"redemption_event_tachyon_ship"*
- **The fleet:**
  - **The leader:**
    - Remember this as target *"redemption_event_tachyon_leader"*
    - Set leader flag *"redemption_event_tachyon_leader"*

## Options (1)

1. Lock weapons on target.

## Option 1 of 1: Lock weapons on target.

Button text key: `STH_redemption.64.a`

### Effects

- **The fleet:**
  - **The leader:**
    - +170 Add Experience
- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Any Situation:**
        - Is Situation Type: Klingon Civil War.
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_star_empire"* is set
      - Trigger event [STH_redemption.67](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md)

### Triggers events

- [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)

## Triggers (1)

Events this event fires:

- [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`) <- **this event**
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`)

## Flags set by this event

`redemption_event_tachyon_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
