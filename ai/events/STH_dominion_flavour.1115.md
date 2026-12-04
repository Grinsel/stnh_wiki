# Diplomatic Incident

- **Type:** Event
- **ID:** `STH_dominion_flavour.1115`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1115](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.1115)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Diplomatic Incident (text key `STH_dominion_flavour.1115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

\[recent_country_dom_envoy_event.GetRulerTitle\] we have received troubling news from our embassy on \[dom_envoy_target_country.capital_scope.GetName\], one of our most trusted envoys appears to have acted in a most unprofessional manner by insulting the leader of \[dom_envoy_target_country.GetName\]. This behaviour is completely unexpected from \[changling_envoy.GetName\], who up until this point has been the model envoy. The political backlash caused by this event could seriously harm our relationship with \[dom_envoy_target_country.GetName\] and to make matters worse our security services were unable to apprehend the envoy as the disappeared from their locked room.

## Description variant 2 of 2

\[recent_country_dom_envoy_event.GetRulerTitle\] we have received troubling news from our embassy on \[dom_envoy_target_country.capital_scope.GetName\], one of our most trusted envoys appears attacked and attempted to kill several members of the leadership of \[dom_envoy_target_country.GetName\]. No one in our diplomatic services saw this behaviour in \[changling_envoy.GetName\], and they have an exemplary record. The political fallout from this event could seriously harm our relationship with \[dom_envoy_target_country.GetName\] who are calling for the immediate arrest of our envoy, but to make matters worse they appear to have escaped our custody and have been found dead before we could question them.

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

1. Issue a formal apology.
2. We cannot accept any involvement.
3. Open an investigation now.

## Option 1 of 3: Issue a formal apology.

Button text key: `STH_dominion_flavour.1115.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1116](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md)
  - Set country flag *"STH_dominion_flavour.1115_apologise"* (5 days)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_major"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_insult"* towards Target "recent country dom envoy event"
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_minor"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_concerned"* towards Target "recent country dom envoy event"

### Triggers events

- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`)

### Flags set

`STH_dominion_flavour.1115_apologise`

## Option 2 of 3: We cannot accept any involvement.

Button text key: `STH_dominion_flavour.1115.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1116](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md)
  - Set country flag *"STH_dominion_flavour.1115_deny"* (5 days)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_major"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_outraged"* towards Target "recent country dom envoy event"
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"STH_dominion_flavour.1112_minor"* is set
  - **Then do:**
    - Apply opinion modifier *"opinion_very_concerned"* towards Target "recent country dom envoy event"

### Triggers events

- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`)

### Flags set

`STH_dominion_flavour.1115_deny`

## Option 3 of 3: Open an investigation now.

Button text key: `STH_dominion_flavour.1115.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Influence: Amount: at least 150
  - Has Counter Espionage: **yes**

### Effects

- Large Fixed Influence Cost: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"dom_envoy_target_country"* is set
  - Trigger event [STH_dominion_flavour.1116](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md)
  - Set country flag *"STH_dominion_flavour.1115_investigate"* (5 days)
  - Apply opinion modifier *"assassination_forgiven"* towards Target "recent country dom envoy event"
- **If the following is true:**
  - Has policy: *"counter_espionage_1"*
- **Then do:**
  - **Randomly choose one of:**
    - **70:**
      - Trigger event [STH_dominion_flavour.1122](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1122.md) after 30 days (random delay up to 10 days)
    - **30:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Established Contact: Event Target:The Dominion
      - Trigger event [STH_dominion_flavour.1123](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) after 30 days (random delay up to 10 days)
- **If the following is true:**
  - Has policy: *"counter_espionage_2"*
- **Then do:**
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_dominion_flavour.1122](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1122.md) after 30 days (random delay up to 10 days)
    - **50:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Established Contact: Event Target:The Dominion
      - Trigger event [STH_dominion_flavour.1123](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) after 30 days (random delay up to 10 days)
- **If the following is true:**
  - Has policy: *"counter_espionage_3"*
- **Then do:**
  - **Randomly choose one of:**
    - **30:**
      - Trigger event [STH_dominion_flavour.1122](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1122.md) after 30 days (random delay up to 10 days)
    - **70:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has Established Contact: Event Target:The Dominion
      - Trigger event [STH_dominion_flavour.1123](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) after 30 days (random delay up to 10 days)

### Triggers events

- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`)
- [Investigation into Envoy behaviour draws no results](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1122.md) (`STH_dominion_flavour.1122`)
- [Dominion involvement suspected!](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) (`STH_dominion_flavour.1123`)

### Flags set

`STH_dominion_flavour.1115_investigate`

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_flavour.1112`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1112.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Diplomatic Incident on \[dom_envoy_target_country.capital_scope.GetName\[](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1116.md) (`STH_dominion_flavour.1116`) - from option 1, option 2, option 3
- [Investigation into Envoy behaviour draws no results](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1122.md) (`STH_dominion_flavour.1122`) - from option 3
- [Dominion involvement suspected!](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1123.md) (`STH_dominion_flavour.1123`) - from option 3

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
- depth 14: [Diplomatic Incident](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.1115.md) (`STH_dominion_flavour.1115`) <- **this event**

## Flags set by this event

`STH_dominion_flavour.1115_apologise`, `STH_dominion_flavour.1115_deny`, `STH_dominion_flavour.1115_investigate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
