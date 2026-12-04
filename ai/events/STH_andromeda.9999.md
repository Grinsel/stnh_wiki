# STH_andromeda.9999

- **Type:** Event
- **ID:** `STH_andromeda.9999`
- **Listed in:** [Events > STH_andromeda](https://www.stnewhorizons.org/ai/events/groups/sth-andromeda.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.9999](https://www.stnewhorizons.org/events.html?namespace=STH_andromeda&selectedEvent=STH_andromeda.9999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andromeda` (faction: generic, category: misc, 56 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_andromedan_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"32"* is set
    - `_united_federation_of_planets = true`
  - Remember this globally as target *"32"*
  - `_united_federation_of_planets = true`
  - Establish Communications: Root
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"32"* is set
      - `_starfleet_admiral = true`
    - Remember this as target *"32"*
    - `_starfleet_admiral = true`
  - Assign leader: Target "32 starfleet admiral"
  - **Set Subject Of:**
    - Who: Root
    - Preset: Preset Agency
- Gain 100 intel on Target "32 united federation of planets"
- **Every Agreement:**
  - **Where:**
    - Agreement Preset: Preset Agency
  - **Set Agreement Preset:**
    - Preset: Preset Agency
    - Apply Terms: **yes**

## Triggered By (1)

Events that fire this event:

- [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`) - via option 3 "Your help is most welcome."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Attackers Flee](https://www.stnewhorizons.org/ai/events/STH_andromeda.2.md) (`STH_andromeda.2`)
- depth 1: [\[andromeda_pre_planet_2.GetName\] destroyed by attackers](https://www.stnewhorizons.org/ai/events/STH_andromeda.4.md) (`STH_andromeda.4`)
- depth 2: [Incoming hail from Starfleet](https://www.stnewhorizons.org/ai/events/STH_andromeda.9.md) (`STH_andromeda.9`)
- depth 3: [`STH_andromeda.9999`](https://www.stnewhorizons.org/ai/events/STH_andromeda.9999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
