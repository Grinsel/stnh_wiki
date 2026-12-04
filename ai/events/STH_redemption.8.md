# Redemption

- **Type:** Event
- **ID:** `STH_redemption.8`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.8](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Redemption (text key `STH_redemption.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Our spies within the Klingon Empire have advised us that the Empire attempted to seek the help of Starfleet, who rejected their request for help. Whilst this action will no doubt damage the relationship between both sides it does not aid our attempts to gain influence within the High Council

## Options (1)

1. Good work Sela.

## Option 1 of 1: Good work Sela.

Button text key: `STH_redemption.7.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sela"* is set
  - -350 Add Experience

## Triggered By (1)

Events that fire this event:

- [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`) - via option 2 "This is not our business."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md)
- depth 5: [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`)
- depth 6: [A meeting with Sela](https://www.stnewhorizons.org/ai/events/STH_redemption.3.md) (`STH_redemption.3`)
- depth 7: [High Council Meeting](https://www.stnewhorizons.org/ai/events/STH_redemption.4.md) (`STH_redemption.4`)
- depth 8: [Inbound Message from the Klingon Ambassador](https://www.stnewhorizons.org/ai/events/STH_redemption.5.md) (`STH_redemption.5`)
- depth 9: [Rite of Succession](https://www.stnewhorizons.org/ai/events/STH_redemption.6.md) (`STH_redemption.6`)
- depth 10: [Redemption](https://www.stnewhorizons.org/ai/events/STH_redemption.8.md) (`STH_redemption.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
