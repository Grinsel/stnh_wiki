# \[DefiledCountry.GetName\]

- **Type:** Event
- **ID:** `anomaly.4016`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4016](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `anomaly.4016.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_5.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: DefiledCorpseTrue

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"DefiledCountry"*
- Trigger event [anomaly.4017](https://www.stnewhorizons.org/ai/events/anomaly.4017.md) after 5 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_post_communications_established`

## Triggered By (3)

Events that fire this event:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - via its own effects (not a specific option)
- [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`) - via its own effects (not a specific option)
- [First Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.2.md) (`STH_warpcapable.2`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4017.md) (`anomaly.4017`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [\[DefiledCountry.GetName\]](https://www.stnewhorizons.org/ai/events/anomaly.4016.md) (`anomaly.4016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
