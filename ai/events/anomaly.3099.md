# The Ransomeers: Unexpected Saviors

- **Type:** Event
- **ID:** `anomaly.3099`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3099](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.3099)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Ransomeers: Unexpected Saviors (text key `anomaly.3099.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_space_station` ([image](https://www.stnewhorizons.org/pictures/space_station.webp))
- **Source file:** `anomaly_events_4.txt`

## Description

Military action by the \[From.From.GetName\] has destroyed the Ransomeer forces.

The \[Root.GetSpeciesAdj\] captives made a successful escape attempt during the attack, and are now safely on board a lifeboat well on its way to be a rendezvous \[Root.GetSpeciesAdj\] rescue vessels.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Remove Relation Flag:**
  - Who: From
  - Flag: Ransomeer Relation
- **The source:**
  - Destroy country: yes
- Remove country flag *"captive_rescue"*

## Options (1)

1. We are eternally grateful.

## Option 1 of 1: We are eternally grateful.

Button text key: `anomaly.3099.a`

### Effects

- Apply opinion modifier *"opinion_live_captives"* towards The source's source
- End event chain: *"ransomeer_chain"*

## Triggered By (1)

Events that fire this event:

- [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`anomaly.3097`](https://www.stnewhorizons.org/ai/events/anomaly.3097.md)
- depth 1: [The Ransomeers: Dust and Echoes](https://www.stnewhorizons.org/ai/events/anomaly.3098.md) (`anomaly.3098`)
- depth 1: [The Ransomeers: Unexpected Saviors](https://www.stnewhorizons.org/ai/events/anomaly.3099.md) (`anomaly.3099`) <- **this event**
- depth 1: [The Ransomeers: Assailed](https://www.stnewhorizons.org/ai/events/anomaly.3100.md) (`anomaly.3100`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
