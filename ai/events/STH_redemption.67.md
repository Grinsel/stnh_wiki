# Fleet Detected!

- **Type:** Event
- **ID:** `STH_redemption.67`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.67](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.67)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Fleet Detected! (text key `STH_redemption.67.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The Starfleet ships are locking weapons onto our cloak fleets, they must have detected us with that Tachyon Grid. Continuing to press on could result on them firing on us whilst our shields are down!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sela"* is set
  - Remember this as target *"sela"*

## Options (2)

1. Hail the lead vessel.
2. Full Retreat.

## Option 1 of 2: Hail the lead vessel.

Button text key: `STH_redemption.67.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.68](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x100000)** if Canon Mode Activated:

### Triggers events

- [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)

## Option 2 of 2: Full Retreat.

Button text key: `STH_redemption.67.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.69](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md)

### Triggers events

- [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)

## Triggered By (1)

Events that fire this event:

- [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`) - via option 1 "Lock weapons on target."

## Triggers (2)

Events this event fires:

- [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`) - from option 1
- [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`) - from option 2

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`)
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`) <- **this event**
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`)
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
