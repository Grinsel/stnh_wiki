# STH_dominion_flavour.5001

- **Type:** Event
- **ID:** `STH_dominion_flavour.5001`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5001](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Has **Fanatic Xenophile** ethic OR Has **Xenophile** ethic OR Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic OR Has Ai Personality: Federation Builders
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - **Modifier:**
        - `factor = 0`
        - **The source:**
          - Has **Fanatic Xenophile** ethic
          - Has **Fanatic Pacifist** ethic
      - **Modifier:**
        - `factor = 0.5`
        - **The source:**
          - **Any one of:**
            - Country flag *"significant_power"* is set
            - Country flag *"major_faction"* is set
            - Relative power: \[{"who":"event_target:the_dominion"},{"value":{"\>=":"equivalent"}}\]
      - Trigger event [STH_dominion_flavour.5002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) after 700 days (random delay up to 30 days)
- **Otherwise:**
  - Trigger event [STH_dominion_flavour.5002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) after 650 days (random delay up to 30 days)

## Triggered By (1)

Events that fire this event:

- [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`) - via option 1 "\[hegemonyMember1.GetName\].", option 2 "\[hegemonyMember2.GetName\].", option 3 "\[hegemonyMember3.GetName\].", option 4 "\[hegemonyMember4.GetName\].", option 5 "\[hegemonyMember5.GetName\].", option 6 "\[hegemonyMember6.GetName\]."

## Triggers (1)

Events this event fires:

- [New Member of the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5002.md) (`STH_dominion_flavour.5002`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 10: [`STH_onaction.550`](https://www.stnewhorizons.org/ai/events/STH_onaction.550.md)
- depth 11: [The Great Link](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1001.md) (`STH_dominion_flavour.1001`)
- depth 12: [Expand the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5000.md) (`STH_dominion_flavour.5000`)
- depth 13: [`STH_dominion_flavour.5001`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.5001.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
