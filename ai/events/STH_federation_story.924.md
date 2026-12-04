# Abandon Ship

- **Type:** Event
- **ID:** `STH_federation_story.924`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.924](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.924)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Abandon Ship (text key `STH_federation_story.924.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[ship_destroyed_leader.GetName\] watches as \[ship_destroyed_wok.GetName\] explodes in a spectuacular warp core breach and with it ends the threat of Khan and his followers at the cost of some of Starfleets finest.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ship_destroyed_leader"*
- **The leader:**
  - Unassign leader
- Remember this as target *"ship_destroyed_wok"*
- Destroy Ship: This

## Options (1)

1. The threat is over.

## Option 1 of 1: The threat is over.

Button text key: `STH_federation_story.924.a`

### Effects

- **The owner:**
  - Trigger event [STH_federation_story.926](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) after 2 days

### Triggers events

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)

## Triggered By (1)

Events that fire this event:

- [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`) - via option 4 "Abandon Ship."

## Triggers (1)

Events this event fires:

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`)
- depth 1: [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`) <- **this event**
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
