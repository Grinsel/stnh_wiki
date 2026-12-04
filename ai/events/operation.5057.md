# Panicked Operatives

- **Type:** Event
- **ID:** `operation.5057`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5057](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5057)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Panicked Operatives (text key `operation.5057.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom.target`
- **Picture:** `GFX_evt_operative_chase` ([image](https://www.stnewhorizons.org/pictures/operative_chase.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Our auxiliary operatives in the \[target_country.GetName\] have reacted with horror upon learning the truth of their once-intangible suspicions. Spymaster \[operation.leader.GetName\] revealed only a glimpse of the bigger picture to them, but it was sufficient to disrupt our supply lines. Our ability to subvert \[target_country.GetAdj\] Encryption is reduced for a time.

## Trigger Conditions

The event can only fire if:

- The source's source exists
- Target "target country" exists

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

### Effects

- **The source's source -> Spynetwork:**
  - Apply modifier **"Lost Auxiliary Operatives"** for 360 days

## Triggered By (1)

Events that fire this event:

- [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`) - via option 2 "Let us see where these 'insights' may lead."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Confidence Wavers](https://www.stnewhorizons.org/ai/events/operation.5055.md) (`operation.5055`)
- depth 1: [Unwavering Insight](https://www.stnewhorizons.org/ai/events/operation.5056.md) (`operation.5056`)
- depth 1: [Panicked Operatives](https://www.stnewhorizons.org/ai/events/operation.5057.md) (`operation.5057`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
