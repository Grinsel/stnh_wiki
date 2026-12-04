# STH_dominion_flavour.1112

- **Type:** Event
- **ID:** `STH_dominion_flavour.1112`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1112](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1112)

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

- **Randomly choose one of:**
  - **25:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
      - Trigger event [STH_dominion_flavour.1113](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1113.md) after 5 days (random delay up to 2 days)
  - **30:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
      - Trigger event [STH_dominion_flavour.1115](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) after 7 days (random delay up to 2 days)
      - Set country flag *"STH_dominion_flavour.1112_minor"* (30 days)
  - **40:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
      - Trigger event [STH_dominion_flavour.1115](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) after 10 days (random delay up to 3 days)
      - Set country flag *"STH_dominion_flavour.1112_major"* (30 days)
  - **5:**
    - **Modifier:**
      - `add = 15`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"counter_espionage_1"*
    - **Modifier:**
      - `add = 35`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"counter_espionage_2"*
    - **Modifier:**
      - `add = 60`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"counter_espionage_3"*
    - **Modifier:**
      - `add = 25`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"tal_shiar_espionage_1"*
    - **Modifier:**
      - `add = 45`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"tal_shiar_espionage_2"*
    - **Modifier:**
      - `add = 70`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"tal_shiar_espionage_3"*
    - **Modifier:**
      - `add = 25`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"obsidian_espionage_1"*
    - **Modifier:**
      - `add = 45`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"obsidian_espionage_2"*
    - **Modifier:**
      - `add = 70`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"obsidian_espionage_3"*
    - **Modifier:**
      - `add = 20`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"ufp_espionage_1"*
    - **Modifier:**
      - `add = 40`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"ufp_espionage_2"*
    - **Modifier:**
      - `add = 65`
      - **For any country where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
        - Has policy: *"fed_section_31_policy"*
    - **Pick a random country:**
      - **Where:**
        - Country flag *"recent_country_dom_envoy_event"* is set
      - Trigger event [STH_dominion_flavour.1116](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) after 4 days (random delay up to 1 days)

## Triggered By (1)

Events that fire this event:

- [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`) - via option 1 "Damage relations with \[dom_envoy_target_1.GetName\].", option 2 "Damage relations with \[dom_envoy_target_2.GetName\].", option 3 "Damage relations with \[dom_envoy_target_3.GetName\].", option 4 "Damage relations with \[dom_envoy_target_4.GetName\].", option 5 "Damage relations with \[dom_envoy_target_5.GetName\]."

## Triggers (3)

Events this event fires:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1113.md) (`STH_dominion_flavour.1113`) - from the event's own effects (not a specific option)
- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`) - from the event's own effects (not a specific option)
- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`) - from the event's own effects (not a specific option)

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
- depth 12: [Replace an Envoy](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1111.md) (`STH_dominion_flavour.1111`)
- depth 13: [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) <- **this event**

## Flags set by this event

`STH_dominion_flavour.1112_major`, `STH_dominion_flavour.1112_minor`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
