# ... Tasha?

- **Type:** Event
- **ID:** `STH_redemption.68`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.68](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.68)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** ... Tasha? (text key `STH_redemption.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

No, Captain. I am Commander Sela. The woman you knew as Tasha Yar was my mother. Deploying an invasion fleet along our border is a clear act of aggression.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sela"* is set
    - Remember this as target *"sela"*

## Options (4)

1. How could Yar be your mother?
2. Can I meet Tasha?
3. We will not be backing down.
4. We cannot afford a conflict.

## Option 1 of 4: How could Yar be your mother?

Button text key: `STH_redemption.68.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** All I know is that Tasha Yar was my mother, and died whilst trying to take me from my home.

## Option 2 of 4: Can I meet Tasha?

Button text key: `STH_redemption.68.b`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Everything in me that was human died that day with my mother. All that's left is Romulan. Never doubt that.

## Option 3 of 4: We will not be backing down.

Button text key: `STH_redemption.68.c`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.73](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) after 2 days

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)

## Option 4 of 4: We cannot afford a conflict.

Button text key: `STH_redemption.68.d`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.71](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) after 2 days

### Triggers events

- [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)

## Triggered By (1)

Events that fire this event:

- [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`) - via option 1 "Hail the lead vessel."

## Triggers (2)

Events this event fires:

- [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`) - from option 4
- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`) - from option 3

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Cloak Ship Detected](https://www.stnewhorizons.org/ai/events/STH_redemption.64.md) (`STH_redemption.64`)
- depth 1: [Fleet Detected!](https://www.stnewhorizons.org/ai/events/STH_redemption.67.md) (`STH_redemption.67`)
- depth 2: [... Tasha?](https://www.stnewhorizons.org/ai/events/STH_redemption.68.md) (`STH_redemption.68`) <- **this event**
- depth 2: [Cloaked Fleet Retreats](https://www.stnewhorizons.org/ai/events/STH_redemption.69.md) (`STH_redemption.69`)
- depth 3: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.71.md) (`STH_redemption.71`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.73.md) (`STH_redemption.73`)
- depth 4: [Starfleet Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.72.md) (`STH_redemption.72`)
- depth 4: [Romulans Backs Down](https://www.stnewhorizons.org/ai/events/STH_redemption.74.md) (`STH_redemption.74`)
- depth 4: [Starfleet Exposes a Romulan theat](https://www.stnewhorizons.org/ai/events/STH_redemption.75.md) (`STH_redemption.75`)
- depth 5: [Federation Repel Romulans](https://www.stnewhorizons.org/ai/events/STH_redemption.70.md) (`STH_redemption.70`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
