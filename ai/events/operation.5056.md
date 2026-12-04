# Unwavering Insight

- **Type:** Event
- **ID:** `operation.5056`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5056](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5056)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Unwavering Insight (text key `operation.5056.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom.target`
- **Picture:** `GFX_evt_gunrunning` ([image](https://www.stnewhorizons.org/pictures/gunrunning.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our auxiliary operatives in the \[target_country.GetName\] have applied themselves with unusual fervor upon learning that their once-intangible suspicions were founded in a real cause after all. Spymaster \[operation.leader.GetName\] maintains a strict information quarantine, but reports that \[operation.leader.GetHisHer\] supply lines have never been smoother.

## Trigger Conditions

The event can only fire if:

- The source's source exists
- Target "target country" exists

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- **The source's source -> Spynetwork:**
  - Apply modifier **"Insightful Auxiliary Operatives"** for 1080 days

## Triggered By (1)

Events that fire this event:

- [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`) - via option 2 "Let us see where these 'insights' may lead."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`)
- depth 1: [Unwavering Insight](https://www.stnewhorizons.org/ai/events/operation.5056.md) (`operation.5056`) <- **this event**
- depth 1: [Panicked Operatives](https://www.stnewhorizons.org/ai/events/operation.5057.md) (`operation.5057`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
