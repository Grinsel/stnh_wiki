# The Ransomeers: Assailed

- **Type:** Event
- **ID:** `anomaly.3100`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3100](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Assailed (text key `anomaly.3100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Military action by an unknown force destroyed the Ransomeer pirates.

Miraculously, the \[Root.GetSpeciesAdj\] captives managed to break out and steal a lifeboat during the attack, and are now well on their way back to \[Root.Capital.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Remove Relation Flag:**
  - Who: From
  - Flag: Ransomeer Relation
- **The source:**
  - Destroy country: yes
- Remove country flag *"captive_rescue"*
- Set country flag *"ransomeer_done"*

## Options (1)

1. Most fortuitous, and mysterious.

## Option 1 of 1: Most fortuitous, and mysterious.

Button text key: `anomaly.3100.a`

### Effects

- End event chain: *"ransomeer_chain"*

## Triggered By (1)

Events that fire this event:

- [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md)
- depth 1: [The Ransomeers: Dust and Echoes](https://www.stnewhorizons.org/ai/events/anomaly.3098.md) (`anomaly.3098`)
- depth 1: [The Ransomeers: Unexpected Saviors](https://www.stnewhorizons.org/ai/events/anomaly.3099.md) (`anomaly.3099`)
- depth 1: [The Ransomeers: Assailed](https://www.stnewhorizons.org/ai/events/anomaly.3100.md) (`anomaly.3100`) <- **this event**

## Flags set by this event

`ransomeer_done`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
