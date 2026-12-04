# Establish a Truce

- **Type:** Event
- **ID:** `STH_policy.61`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.61](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.61)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Establish a Truce (text key `STH_policy.61.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

We have been approached by \[Prev.GetName\] who are looking to call us into a diplomatic peace conference to discuss establishing a truce between our empires and the start of peace between our worlds.

## Options (2)

1. Accept the Proposal.
2. Reject the Proposal.

## Option 1 of 2: Accept the Proposal.

Button text key: `STH_policy.61.a`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.63](https://www.stnewhorizons.org/ai/events/STH_policy.63.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 35`
- **+20 priority**
- **+40 priority**
- **+40 priority**

### Triggers events

- [Open to peace talks](https://www.stnewhorizons.org/ai/events/STH_policy.63.md) (`STH_policy.63`)

## Option 2 of 2: Reject the Proposal.

Button text key: `STH_policy.61.b`

### Effects

- ***Behind the scenes:***
  - **The source's source:**
    - Trigger event [STH_policy.62](https://www.stnewhorizons.org/ai/events/STH_policy.62.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **+20 priority**
- **+30 priority**

### Triggers events

- [Truce has been rejected](https://www.stnewhorizons.org/ai/events/STH_policy.62.md) (`STH_policy.62`)

## Triggered By (1)

Events that fire this event:

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`) - via option 1 "Reach out to \[playerTruceCountry_rival1.GetName\].", option 2 "Reach out to \[playerTruceCountry_rival2.GetName\].", option 3 "Reach out to \[playerTruceCountry_rival3.GetName\].", option 4 "Reach out to \[playerTruceCountry_rival4.GetName\]."

## Triggers (2)

Events this event fires:

- [Truce has been rejected](https://www.stnewhorizons.org/ai/events/STH_policy.62.md) (`STH_policy.62`) - from option 2
- [Open to peace talks](https://www.stnewhorizons.org/ai/events/STH_policy.63.md) (`STH_policy.63`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.60.md) (`STH_policy.60`)
- depth 11: [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
