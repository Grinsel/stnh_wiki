# Open to peace talks

- **Type:** Event
- **ID:** `STH_policy.63`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.63](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Open to peace talks (text key `STH_policy.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we have listened to your offer and are open to further discussions on the topic of a short-term truce. We have opened our borders and will host an envoy at our capital to further discuss this proposal.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"playerTruceCountry_rival_selected"* is set
  - End Rivalry: Root
  - **Set Closed Borders:**
    - Who: Root
    - Status: **no**
    - +600 Forced
  - Remember this as target *"playerTruceCountry_rival_selected"*

## Options (2)

1. Send an Admiral.
2. Send a Scientist.

## Option 1 of 2: Send an Admiral.

Button text key: `STH_policy.63.a`

### Effects

- **Enable special project:**
  - Name: Peace Conference
  - Location: Event Target:PlayerTruceCountry Rival Selected.Capital Scope

## Option 2 of 2: Send a Scientist.

Button text key: `STH_policy.63.b`

### Effects

- **Enable special project:**
  - Name: Peace Conference
  - Location: Event Target:PlayerTruceCountry Rival Selected.Capital Scope

## Triggered By (1)

Events that fire this event:

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`) - via option 1 "Accept the Proposal."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`)
- depth 12: [Open to peace talks](https://www.stnewhorizons.org/ai/events/STH_policy.63.md) (`STH_policy.63`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
