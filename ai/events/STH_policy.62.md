# Truce has been rejected

- **Type:** Event
- **ID:** `STH_policy.62`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.62](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.62)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Truce has been rejected (text key `STH_policy.62.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we are here to inform you that the people of \[from.GetName\] have no interest in your offer of peace and a truce. We would welcome the chance to challenge you in combat should it come to this.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"playerTruceCountry_rival_selected"* is set
  - Remember this as target *"playerTruceCountry_rival_selected"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **The source:**
  - Apply opinion modifier *"opinion_insult"* towards The root scope
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"playerTruceCountry_rival_selected"* is set
    - Remove country flag *"playerTruceCountry_rival_selected"*

## Triggered By (1)

Events that fire this event:

- [Establish a Truce](https://www.stnewhorizons.org/ai/events/STH_policy.61.md) (`STH_policy.61`) - via option 2 "Reject the Proposal."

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
- depth 12: [Truce has been rejected](https://www.stnewhorizons.org/ai/events/STH_policy.62.md) (`STH_policy.62`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
