# Ships fall prey to the Construct

- **Type:** Event
- **ID:** `STH_prodigy.12`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.12](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Ships fall prey to the Construct (text key `STH_prodigy.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_protostar` ([image](https://www.stnewhorizons.org/pictures/protostar.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description

As the Construct's effect makes its way through the fleet, our engineers propose a solution that involves cutting all intra-ship communications. to halt the spread of the Construct virus, at the short-term effect of our battle effectiveness.

## Options (2)

1. Cut all Intra-Ship Communications.
2. We will fight on.

## Option 1 of 2: Cut all Intra-Ship Communications.

Button text key: `STH_prodigy.12.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: more than 400

### Effects

- Large Fixed Energy Cost: **yes**
- Apply modifier **"Disrupted Comms"** for 360 days

## Option 2 of 2: We will fight on.

Button text key: `STH_prodigy.12.b`

### Effects

- **For every owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is Hero Ship: **no**
    - **None of these:**
      - Ship size is **Deep Space Station**
      - Ship size is **Nor-Class Station**
  - **Randomly choose one of:**
    - **30:**
    - **70:**
      - **The leader:**
        - Unassign leader
      - Transfer ownership to: Target "vau nakat order"

## Triggered By (1)

Events that fire this event:

- [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`) - via option 1 "We are now at war."

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [The Protostar arrives](https://www.stnewhorizons.org/ai/events/STH_prodigy.10.md) (`STH_prodigy.10`)
- depth 3: [Fleets compromised by the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.11.md) (`STH_prodigy.11`)
- depth 4: [Ships fall prey to the Construct](https://www.stnewhorizons.org/ai/events/STH_prodigy.12.md) (`STH_prodigy.12`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
