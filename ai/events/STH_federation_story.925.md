# Of all the souls \[wrath_of_khan_2.GetName\] was the most human

- **Type:** Event
- **ID:** `STH_federation_story.925`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.925](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.925)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Of all the souls \[wrath_of_khan_2.GetName\] was the most human (text key `STH_federation_story.925.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_leaderDeathFederation` ([image](https://www.stnewhorizons.org/pictures/leaderDeathFederation.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The radiation was too much for \[wrath_of_khan_2.GetName\], but the Admiral was able to secure the warp core and bring the ship back into a stable situation. Their sacrifice managed to save the ship and crew and with Khan and his minions destroyed peace has been restored to the quadrant.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"wrath_of_khan_2"*
    - **Kill leader:**
      - Show Notification: **yes**

## Options (1)

1. Their sacrifice is not in vain.

## Option 1 of 1: Their sacrifice is not in vain.

Button text key: `STH_federation_story.925.a`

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
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`) <- **this event**
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`)
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
