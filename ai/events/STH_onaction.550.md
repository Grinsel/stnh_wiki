# STH_onaction.550

- **Type:** Event
- **ID:** `STH_onaction.550`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.550](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.550)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Federation: **yes**
- **The federation:**
  - **For any member where:**
    - Is a subject/vassal

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The federation:**
  - **Every Member:**
    - **Where:**
      - Is an overlord
      - **For any subject where:**
        - Is In Federation With: Prev
    - Set country flag *"left_federation_overlord"* (10 days)
    - **Every Subject:**
      - **Where:**
        - Is In Federation With: Prev
        - **Any one of:**
          - Is Dominion Member: **yes**
          - Is Agency Country: **yes**
          - Country flag *"tkuvma_rebellion_country"* is set
          - Country flag *"sth_event_country"* is set
          - Country flag *"tkuvma_rebellion"* is set
          - Country flag *"house_of_tkuvma"* is set
      - **Leave Alliance:**
        - Override Requirements: **yes**
        - Apply Opinion Penalty: **no**

## After Effects

Executed after the player has picked an option (whichever it is):

- **If the following is true:**
  - **For any country where:**
    - Is Agency Country: OR Is Dominion Member: OR Country flag *"united_federation_of_planets"* is set
    - Country flag *"left_federation_overlord"* is set
- **Then do:**
  - Set country flag *"STH_onaction.550"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_join_federation`

## Triggered By (2)

Events that fire this event:

- [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`) - via option 8 "Remove all Dominion Members from our Coalition."
- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 4 "Remove Member Worlds from our Alliances."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md) <- **this event**

## Flags set by this event

`left_federation_overlord`, `STH_onaction.550`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
