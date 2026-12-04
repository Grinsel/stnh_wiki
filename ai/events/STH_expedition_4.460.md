# Flagship 3-Year Mission Year 2: Strange Events

- **Type:** Event
- **ID:** `STH_expedition_4.460`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.460](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.460)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Strange Events (text key `STH_expedition.460.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong1` ([image](https://www.stnewhorizons.org/pictures/lonely_among1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

After much searching, the crew are ready to abandon the search when suddenly one of the consoles displays a single letter - could it be the Captain?

The First Office races to the transporter room and orders the chief to recombine the last used energy pattern, hoping that \[sth_expedition_Leader_flag.GetName\] has worked their way into the transporter.

The transporter chief energizes and mercifully the Captain materializes on the transporter pad. with only a vague memory of what happened to them.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. It is a miracle.

## Option 1 of 1: It is a miracle.

Button text key: `STH_expedition.460.a`

### Effects

- Small Fixed Deuterium Reward: **yes**
- **Target "sth expedition hero Leader 1":**
  - +2000 Add Experience

## Triggered By (2)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`) - via option 2 "We must keep searching."
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`) - via option 2 "Keep looking."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.459.md) (`STH_expedition_4.459`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.460.md) (`STH_expedition_4.460`) <- **this event**
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.461.md) (`STH_expedition_4.461`)
- depth 1: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.462.md) (`STH_expedition_4.462`)
- depth 2: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.463.md) (`STH_expedition_4.463`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
