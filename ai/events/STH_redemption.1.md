# STH_redemption.1

- **Type:** Event
- **ID:** `STH_redemption.1`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.1](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_redemption_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 60
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: at least 213
- Country flag *"klingon_empire"* is set
- Is independent
- **For any country where:**
  - Country flag *"klingon_empire"* is set
  - **Opinion Level:**
    - Who: Event Target:United Federation Of Planets
    - Level: at least neutral

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"redemption_event_started"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - **None of the following:**
      - **For any subject where:**
        - Is House Duras: **yes**
  - **Then do:**
    - Great House Duras Effect: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any subject where:**
        - Is House Mogh: **yes**
  - **Then do:**
    - Great House Mogh Effect: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any subject where:**
        - Is House Gowron: **yes**
  - **Then do:**
    - Great House Gowron Effect: **yes**
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"gowronLeader"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:KlingonSpecies
      - Name: Gowron
      - Gender: Male
      - +30 Set Age
      - +3 Skill
      - **Traits:**
        - Trait: Glory Seeker
        - Trait: House of Gowron
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"gowronLeader"*
        - Kdf Hero Recruit Message: **yes**
        - Set leader flag *"leader_klingon_house_gowron"*
        - Set leader flag *"leader_klingon_house_selected"*
        - Remember this globally as target *"gowronLeader"*
        - Change Leader Portrait: CharGowron
        - **Change Leader Birthday:**
          - BIRTHDAY: 2300
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_redemption.2](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) after 60 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Message from the Tal Shiar](https://www.stnewhorizons.org/ai/events/STH_redemption.2.md) (`STH_redemption.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_redemption.1`](https://www.stnewhorizons.org/ai/events/STH_redemption.1.md) <- **this event**

## Flags set by this event

`gowronLeader`, `leader_klingon_house_gowron`, `leader_klingon_house_selected`, `redemption_event_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
