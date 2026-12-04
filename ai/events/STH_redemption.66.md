# Fleet Breaches the Blockade

- **Type:** Event
- **ID:** `STH_redemption.66`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.66](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.66)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Fleet Breaches the Blockade (text key `STH_redemption.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The Federation's attempts to prevent our ships from delivering resources to the Klingon Rebels has failed to prevent us from crossing the borders, once again displaying the superiority of Romulan technology and leadership.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sela"* is set
  - Remember this as target *"sela"*
  - +250 Add Experience

## Options (1)

1. Deliver the Resources.

## Option 1 of 1: Deliver the Resources.

Button text key: `STH_redemption.66.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.55](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) after 2 days

### Triggers events

- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)

## Triggered By (1)

Events that fire this event:

- [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`) - via option 1 "Return to normal operations."

## Triggers (1)

Events this event fires:

- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`) <- **this event**
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
