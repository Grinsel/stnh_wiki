# Repeal the Treaty of Algeron

- **Type:** Event
- **ID:** `STH_policy.66`
- **Listed in:** [Events > STH_policy](https://www.stnewhorizons.org/ai/events/groups/sth-policy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.66](https://www.stnewhorizons.org/events.html?namespace=STH_policy&selectedEvent=STH_policy.66)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_policy` (faction: generic, category: misc, 61 events)
- **Title:** Repeal the Treaty of Algeron (text key `STH_policy.66.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `conference_room` ([image](https://www.stnewhorizons.org/pictures/conference_room.webp))
- **Source file:** `STH_policy_mechanics.txt`

## Description

The Treaty of Algeron has constrained the Federation's access to cloaking technology for years, but the political settlement forged in the aftermath of Tomed is no longer sacrosanct to everyone within the Council.

By repealing the treaty restrictions we will lift the ban on Federation cloaking research and formally signal to the Romulan Star Empire that we no longer consider ourselves bound by that portion of the agreement. Such a decision will almost certainly provoke a response from Romulus.

## Options (2)

1. Repeal the treaty restrictions.
2. Maintain the treaty.

## Option 1 of 2: Repeal the treaty restrictions.

Button text key: `STH_policy.66.a`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"federation_tomed_algeron_cloak_banned"*
  - Set country flag *"federation_algeron_no"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
      - Has communications with The root scope
    - Remember this as target *"algeron_repeal_romulan_target"*
  - **If the following is true:**
    - Target "algeron repeal romulan target" exists
    - **Has Opinion Modifier:**
      - Who: Event Target:Algeron Repeal Romulan Target
      - Modifier: Treaty of Algeron
  - **Then do:**
    - **Remove Opinion Modifier:**
      - Who: Event Target:Algeron Repeal Romulan Target
      - Modifier: Treaty of Algeron
  - **If the following is true:**
    - Target "algeron repeal romulan target" exists
  - **Then do:**
    - **Target "algeron repeal romulan target":**
      - **If the following is true:**
        - **Has Opinion Modifier:**
          - Who: Root
          - Modifier: Treaty of Algeron
      - **Then do:**
        - **Remove Opinion Modifier:**
          - Who: Root
          - Modifier: Treaty of Algeron
      - Trigger event [STH_policy.67](https://www.stnewhorizons.org/ai/events/STH_policy.67.md) after 3 days

### Triggers events

- [Federation Repeals the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.67.md) (`STH_policy.67`)

### Flags set

`federation_algeron_no`

## Option 2 of 2: Maintain the treaty.

Button text key: `STH_policy.66.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_policy.10](https://www.stnewhorizons.org/ai/events/STH_policy.10.md)

### Triggers events

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)

## Triggered By (1)

Events that fire this event:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - via option 11 "Repeal the Treaty of Algeron."

## Triggers (2)

Events this event fires:

- [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`) - from option 2
- [Federation Repeals the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.67.md) (`STH_policy.67`) - from option 1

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
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [Repeal the Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_policy.66.md) (`STH_policy.66`) <- **this event**

## Flags set by this event

`federation_algeron_no`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
