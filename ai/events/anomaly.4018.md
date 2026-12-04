# anomaly.4018

- **Type:** Event
- **ID:** `anomaly.4018`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4018](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.4018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `anomaly_events_5.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"me"*
- **FROM:**
  - **The star system:**
    - Remember this as target *"anomaly_planet"*
- **Random Galaxy Planet:**
  - **Where:**
    - **Distance:**
      - Source: Event Target:Anomaly Planet
      - Use Bypasses: **no**
      - +1 Min Jumps
      - +8 Max Jumps
    - Has an owner
    - **The owner:**
      - Country type is **Fail text**
      - **None of these:**
        - Country flag *"me"* is set
        - Has Established Contact: Root
  - **The owner:**
    - **Set Relation Flag:**
      - Who: Root
      - Flag: DefiledCorpseTrue
- Remove country flag *"me"*

## Triggered By (1)

Events that fire this event:

- [The Final Rest](https://www.stnewhorizons.org/ai/events/anomaly.4015.md) (`anomaly.4015`) - via option 2 "Open the coffin and study the corpse.", option 3 "Bring it to \[Root.Owner.Capital.GetName\] and display it in a museum."

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [The Final Rest](https://www.stnewhorizons.org/ai/events/anomaly.4015.md) (`anomaly.4015`)
- depth 3: [`anomaly.4018`](https://www.stnewhorizons.org/ai/events/anomaly.4018.md) <- **this event**

## Flags set by this event

`me`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
