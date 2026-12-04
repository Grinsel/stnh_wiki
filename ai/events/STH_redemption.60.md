# Klingon Civil War

- **Type:** Event
- **ID:** `STH_redemption.60`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.60](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.60)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** Klingon Civil War (text key `STH_redemption.60.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_redemption_events.txt`

## Description

Our military council grows ever more concerned that our enemy is managing to build up its forces at an alarming rate, they must be getting help from an outside power, most likely those Romulan cowards, who would never dare confront us directly!

With all our forces searching for the rebels we must once again turn to the humans to help.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is the ruler
  - Remember this as target *"klingon_chancellor"*

## Options (2)

1. Seek help.
2. We need no help!

## Option 1 of 2: Seek help.

Button text key: `STH_redemption.60.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_redemption.61](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) after 2 days

### Triggers events

- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)

## Option 2 of 2: We need no help!

Button text key: `STH_redemption.60.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_redemption.55](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) after 5 days

### Triggers events

- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)

## Triggers (2)

Events this event fires:

- [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md) - from option 2
- [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.53.md) (`STH_redemption.53`)
- depth 1: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.54.md) (`STH_redemption.54`)
- depth 1: [`STH_redemption.55`](https://www.stnewhorizons.org/ai/events/STH_redemption.55.md)
- depth 2: [Klingon Civil War](https://www.stnewhorizons.org/ai/events/STH_redemption.60.md) (`STH_redemption.60`) <- **this event**
- depth 2: [Fleet Breaches the Blockade](https://www.stnewhorizons.org/ai/events/STH_redemption.66.md) (`STH_redemption.66`)
- depth 3: [Incoming Message](https://www.stnewhorizons.org/ai/events/STH_redemption.61.md) (`STH_redemption.61`)
- depth 3: [No sign of any ships](https://www.stnewhorizons.org/ai/events/STH_redemption.65.md) (`STH_redemption.65`)
- depth 4: [Federation agrees to help](https://www.stnewhorizons.org/ai/events/STH_redemption.62.md) (`STH_redemption.62`)
- depth 4: [Federation refuses to help](https://www.stnewhorizons.org/ai/events/STH_redemption.63.md) (`STH_redemption.63`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
