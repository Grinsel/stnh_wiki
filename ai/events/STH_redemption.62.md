# Federation agrees to help

- **Type:** Event
- **ID:** `STH_redemption.62`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.62](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Federation agrees to help (text key `STH_redemption.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_tachyon` ([image](https://www.stnewhorizons.org/pictures/tachyon.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

The Federation has responded to our ask and agreed to set up a Tachyon Dection Grid along our border, whilst it would have been better for them to have provided ships and torpedos, this action should remove the Romulan threat.

## Options (1)

1. They honour us.

## Option 1 of 1: They honour us.

Button text key: `STH_redemption.62.a`

### Effects

- **If the following is true:**
  - Country flag *"redemption_event_gowron"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"gowronLeader"* is set
    - Remember this as target *"gowronLeader"*
  - Assign leader: Target "gowronLeader"
- **If the following is true:**
  - Country flag *"redemption_event_duras"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"durasLeader"* is set
    - Remember this as target *"durasLeader"*
  - Assign leader: Target "durasLeader"

## Triggered By (1)

Events that fire this event:

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`) - via option 1 "Agree to set up a Tachyon Grid."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`)
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`) <- **this event**
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
