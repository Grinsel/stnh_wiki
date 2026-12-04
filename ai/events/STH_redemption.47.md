# The New Chancellor

- **Type:** Event
- **ID:** `STH_redemption.47`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.47](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The New Chancellor (text key `STH_redemption.47.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_council` ([image](https://www.stnewhorizons.org/pictures/klingon_council.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

It is time to confirm the position of Chancellor \[Root.GetRulerName\] in front of the Klingon High Council and our allies. We should send out invites and begin a new era in the Empires grand history.

## Options (2)

1. Send the invites.
2. Send the invites.

## Option 1 of 2: Send the invites.

Button text key: `STH_redemption.47.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.48](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) after 2 days

### Triggers events

- [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`)

## Option 2 of 2: Send the invites.

Button text key: `STH_redemption.47.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Trigger event [STH_redemption.50](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) after 10 days

### Triggers events

- [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`)

## Triggers (2)

Events this event fires:

- [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`) - from option 1
- [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`) - from option 2

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The New Chancellor](https://www.stnewhorizons.org/ai/events/STH_redemption.47.md) (`STH_redemption.47`) <- **this event**
- depth 1: [Message from the Klingon Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.48.md) (`STH_redemption.48`)
- depth 1: [Rebel Attack](https://www.stnewhorizons.org/ai/events/STH_redemption.50.md) (`STH_redemption.50`)
- depth 2: [`STH_redemption.49`](https://www.stnewhorizons.org/ai/events/STH_redemption.49.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
