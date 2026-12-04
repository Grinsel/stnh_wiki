# No sign of any ships

- **Type:** Event
- **ID:** `STH_redemption.65`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.65](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.65)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** No sign of any ships (text key `STH_redemption.65.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_tachyon` ([image](https://www.stnewhorizons.org/pictures/tachyon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The fleet continues to scan the border for any sign of ships attempting to cross the border to aid the Klingon rebels. Several hours pass with no sign of any ships attempting to breach the blockade. It appears our attempt to stop the Romulans crossing the border has either failed or the Romulans have thought better of it.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"redemption_event_tachyon_ship"*
- **The fleet:**
  - **The leader:**
    - Remember this as target *"redemption_event_tachyon_leader"*

## Options (1)

1. Return to normal operations.

## Option 1 of 1: Return to normal operations.

Button text key: `STH_redemption.65.a`

### Effects

- **The fleet:**
  - **The leader:**
    - -50 Add Experience
- ***Behind the scenes:***
  - **If the following is true:**
    - **The owner:**
      - **Any Situation:**
        - Is Situation Type: Klingon Civil War.
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"romulan_star_empire"* is set
      - Trigger event [STH_redemption.66](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md)

### Triggers events

- [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)

## Triggers (1)

Events this event fires:

- [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`) <- **this event**
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
