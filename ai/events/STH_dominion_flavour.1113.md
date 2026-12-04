# Diplomatic Incident

- **Type:** Event
- **ID:** `STH_dominion_flavour.1113`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1113](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Diplomatic Incident (text key `STH_dominion_flavour.1113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

\[recent_country_dom_envoy_event.GetRulerTitle\] \[recent_country_dom_envoy_event.GetRulerName\] we have alarming news, one of our most trusted diplomatic envoys has apparently gone rogue and detonated a bomb on the planet \[dom_envoy_target_country.capital_scope.GetName\]. It is unclear what \[changling_envoy.GetName\] was doing within \[dom_envoy_target_country.GetName\] territory but preliminary investigations show that they were using our diplomatic credentials and claiming to represent our interests.

It is unclear just how much damage was caused by the explosion and \[changling_envoy.GetName\] has not been seen since, so we can only presume they were killed in the explosion. This could serious harm our relationship with \[dom_envoy_target_country.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Remember this as target *"dom_envoy_target_country"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"recent_country_dom_envoy_event"* is set
  - Remember this as target *"recent_country_dom_envoy_event"*
  - **Pick a random envoy:**
    - **Where:**
      - Leader flag *"changling_envoy"* is set
    - Remember this as target *"changling_envoy"*
    - **Kill leader:**
      - Show Notification: **yes**

## Options (3)

1. We should apologise immediately.
2. We deny any involvement.
3. Open an investigation now.

## Option 1 of 3: We should apologise immediately.

Button text key: `STH_dominion_flavour.1113.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1114](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md)
  - Set country flag *"STH_dominion_flavour.1113_apologise"* (5 days)
  - Apply opinion modifier *"opinion_concerned"* towards Target "recent country dom envoy event"

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md) (`STH_dominion_flavour.1114`)

### Flags set

`STH_dominion_flavour.1113_apologise`

## Option 2 of 3: We deny any involvement.

Button text key: `STH_dominion_flavour.1113.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1114](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md)
  - Set country flag *"STH_dominion_flavour.1113_deny"* (5 days)
  - Apply opinion modifier *"opinion_outraged"* towards Target "recent country dom envoy event"

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md) (`STH_dominion_flavour.1114`)

### Flags set

`STH_dominion_flavour.1113_deny`

## Option 3 of 3: Open an investigation now.

Button text key: `STH_dominion_flavour.1113.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: at least 300
  - **Any one of:**
    - Has policy: *"counter_espionage_1"*
    - Has policy: *"counter_espionage_2"*
    - Has policy: *"counter_espionage_3"*
    - Has policy: *"tal_shiar_espionage_1"*
    - Has policy: *"tal_shiar_espionage_2"*
    - Has policy: *"tal_shiar_espionage_3"*
    - Has policy: *"obsidian_espionage_1"*
    - Has policy: *"obsidian_espionage_2"*
    - Has policy: *"obsidian_espionage_3"*
    - Has policy: *"ufp_espionage_1"*
    - Has policy: *"ufp_espionage_2"*
    - Has policy: *"fed_section_31_policy"*

### Effects

- Huge Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1114](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md)
  - Set country flag *"STH_dominion_flavour.1113_investigate"* (5 days)
  - Apply opinion modifier *"assassination_forgiven"* towards Target "recent country dom envoy event"
- **If the following is true:**
  - Has Counter Espionage 1: **yes**
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
    - **30:**
- **If the following is true:**
  - Has Counter Espionage 2: **yes**
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
- **If the following is true:**
  - Has Counter Espionage 3: **yes**
- **Then do:**
  - **Randomly choose one of:**
    - **30:**
    - **70:**

### Triggers events

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md) (`STH_dominion_flavour.1114`)

### Flags set

`STH_dominion_flavour.1113_investigate`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1114.md) (`STH_dominion_flavour.1114`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 13: [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md)
- depth 14: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1113.md) (`STH_dominion_flavour.1113`) <- **this event**

## Flags set by this event

`STH_dominion_flavour.1113_apologise`, `STH_dominion_flavour.1113_deny`, `STH_dominion_flavour.1113_investigate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
