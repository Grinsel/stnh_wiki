# Caretaker Part 1

- **Type:** Event
- **ID:** `STH_caretaker.1`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Caretaker Part 1 (text key `STH_caretaker.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_maquisValJean` ([image](https://www.stnewhorizons.org/pictures/maquisValJean.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\], we have had reports of a distress call coming from deep within a nebula at the edge of our space. Luckily the newly commissioned USS Voyager and her captain Kathryn Janeway are equipped with advanced sensors and deflectors which will allow them to traverse the nebula. Dispatch Voyager to investigate and report back.

## Description variant 2 of 3

Attention \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] our intelligence operatives have reports that smugglers aiding our enemies have been detected attempting to evade our forces in the depths of a uncharted nebula. This is clearly a cowards tactic! Gul Evek commanding the Vetar stands ready to track our enemies down.

## Description variant 3 of 3

Greetings \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] the Tal Shiar have provided reports that one of their undercover operatives requires extraction from a hidden location within a hostile nebula. You will dispatch Commander Rekar, of the Havra, to retrieve our operative at any cost. This is a priority mission for the Empire.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Global flag *"stnh_no_events_mode"* is set
- Has researched **Cruiser Blueprints** OR Has researched **Reman Design Principles Incorporation** OR Has researched **Streamlined Hull Design**
- Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set OR Country flag *"cardassian_union"* is set
- **Not:** Global flag *"caretaker_event_in_progress"* is set
- **None of these:**
  - Country flag *"caretaker_event_complete"* is set
  - Country flag *"caretaker_event_started"* is set
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 71
- **The owner:**
  - **Any Planet Within Border:**
    - Has Carrier Flag: Baku Metaphasic OR Has Carrier Flag: The Badlands OR Has Carrier Flag: Bassen Rift OR Has Carrier Flag: Altamid Planet

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Trigger event [STH_caretaker.2](https://www.stnewhorizons.org/ai/events/STH_caretaker.2.md) after 2 days
- **If the following is true:**
  - **The owner:**
    - Country flag *"romulan_star_empire"* is set
- **Then do:**
  - Trigger event [STH_caretaker.600](https://www.stnewhorizons.org/ai/events/STH_caretaker.600.md) after 2 days
- **If the following is true:**
  - **The owner:**
    - Country flag *"cardassian_union"* is set
- **Then do:**
  - Trigger event [STH_caretaker.500](https://www.stnewhorizons.org/ai/events/STH_caretaker.500.md) after 2 days
- **Pick a random system:**
  - **Where:**
    - Star flag *"caretaker_array"* is set
  - Remember this as target *"ocampan_system"*
- **Create Ambient Object:**
  - Type: Caretaker Array
  - Location: Event Target:Ocampan System
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Caretaker Array

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_caretaker.1.a`

### Effects

- Set country flag *"caretaker_missions_started"*

### Flags set

`caretaker_missions_started`

## Triggered By (2)

Events that fire this event:

- [`STH_caretaker.0`](https://www.stnewhorizons.org/ai/events/STH_caretaker.0.md) - via its own effects (not a specific option)
- [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [For I dipt into the future' ...](https://www.stnewhorizons.org/ai/events/STH_caretaker.2.md) (`STH_caretaker.2`) - from the event's own effects (not a specific option)
- [Caretaker - The Departure](https://www.stnewhorizons.org/ai/events/STH_caretaker.500.md) (`STH_caretaker.500`) - from the event's own effects (not a specific option)
- [Caretaker - The Departure](https://www.stnewhorizons.org/ai/events/STH_caretaker.600.md) (`STH_caretaker.600`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.32.md) (`STH_shipyards.32`)
- depth 8: [`STH_shipyards.515`](https://www.stnewhorizons.org/ai/events/STH_shipyards.515.md)
- depth 9: [Caretaker Part 1](https://www.stnewhorizons.org/ai/events/STH_caretaker.1.md) (`STH_caretaker.1`) <- **this event**

## Flags set by this event

`caretaker_missions_started`, `sth_caretaker_array`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
