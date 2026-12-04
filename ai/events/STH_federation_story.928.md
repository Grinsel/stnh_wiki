# Or the one

- **Type:** Event
- **ID:** `STH_federation_story.928`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.928](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.928)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Or the one (text key `STH_federation_story.928.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_enterprise_legacy` ([image](https://www.stnewhorizons.org/pictures/enterprise_legacy.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

\[ship_alive_leader.GetName\] successfully manages to bring the secondary systems back online and forcibly ejects the warp core before it can breach saving the \[ship_alive_wok.GetName\] and crew from being destroyed. With Khan defeated and Genesis destroyed along with the Reliant the threat to the Federation and the galaxy is over.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ship_alive_leader"*
- **The leader:**
  - +500 Add Experience
- Remember this as target *"ship_alive_wok"*

## Options (1)

1. Well done.

## Option 1 of 1: Well done.

Button text key: `STH_federation_story.928.a`

### Effects

- **The owner:**
  - Trigger event [STH_federation_story.926](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) after 2 days

### Triggers events

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)

## Triggered By (1)

Events that fire this event:

- [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`) - via option 1 "The secondary access port may save us all.", option 2 "The secondary access port may save us all.", option 3 "Send the Captain into the Radiation."

## Triggers (1)

Events this event fires:

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`)
- depth 1: [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`)
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`) <- **this event**
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
