# The Tomed Incident

- **Type:** Event
- **ID:** `STH_tomed.12`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.12](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Tomed Incident (text key `STH_tomed.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_attack` ([image](https://www.stnewhorizons.org/pictures/romulan_attack.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Reports are coming in from our outposts on \[tomed_incident_planet2.GetName\] it appears an unknown force has launched an unprovoked attack on the planet. Starfleet Command has every reason to believe this is an attack from the Romulan Star Empire and has the intention of destroying the colony and all Federation citizens who live there.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "romulan star empire"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Planet flag *"tomed_incident_planet2"* is set
  - Remember this as target *"tomed_incident_planet2"*
- **Create a new country:**
  - Name: 'Romulan Empire
  - Ship Prefix: IRW
  - Type: Enclave
  - Auto Delete: **no**
  - Species: Event Target:RomulanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan2.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - green
      - black
      - null
      - null
  - **Ethos:**
    - Ethic: Militarist
- **The newly created country:**
  - Set country flag *"romulan_tomed_country"*
  - Set country flag *"stnh_can_build_romulan_hulls"*
  - Set country flag *"sth_has_unique_ship_techs"*
  - Set country flag *"stnh_romulan_build_access_bootstrapped"*
  - Remember this as target *"romulan_tomed_country"*
  - **For every country:**
    - Establish Communications No Message: Prev
  - Set Graphical Culture: Romulan
  - **Copy Techs From:**
    - **Target:** event_target:romulan_star_empire
  - **Create Ship Design:**
    - Design: Tomed Praetor
  - Add Ship Design: Last Created Design
  - **Create Ship Design:**
    - Design: Tomed Pontilus
  - Add Ship Design: Last Created Design
  - **Create Ship Design:**
    - Design: Tomed Sharien
  - Add Ship Design: Last Created Design
  - **Create Ship Design:**
    - Design: Tomed T'Liss
  - Add Ship Design: Last Created Design
  - **Create Ship Design:**
    - Design: Tomed S'Tanet
  - Add Ship Design: Last Created Design
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Romulan Blockade
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
  - **Effect:**
    - Set fleet flag *"tomed_incident_planet2_fleet"*
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan tomed country"
  - **Create a new ship:**
    - Name:
    - Design: Tomed Praetor
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Praetor
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Praetor
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Praetor
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Pontilus
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Pontilus
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Sharien
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Sharien
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Sharien
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed Sharien
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed T'Liss
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed T'Liss
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed T'Liss
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tomed S'Tanet
    - Prefix: **yes**
  - **Set Location:**
    - **Target:** event_target:tomed_incident_planet2
    - +500 Distance
    - Angle:
  - **Every Owned Ship:**
    - Apply modifier **"No Retreat"** for -1 days
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:RomulanSpecies
      - Name: Tales Vreenak
      - Gender: Female
      - +5 Skill
  - Assign leader: last_created_leader
  - Trigger event [STH_tomed.13](https://www.stnewhorizons.org/ai/events/STH_tomed.13.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_tomed_country"* is set
  - **Target "united federation of planets":**
    - Remember this as target *"fleetPowerSource"*
  - Remember this as target *"fleetPowerTarget"*
  - Grab Fleet Power To Variable: **yes**
  - Scale Fleet Power To Variable: **yes**
  - **Multiply Variable:**
    - Which: TempFleetValue
    - `value = 1.2`
  - Trigger event [STH_utility_events.100](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) after 3 days

## Options (1)

1. Scramble our forces now!

## Option 1 of 1: Scramble our forces now!

Button text key: `STH_tomed.12.a`

### Effects

- Set global flag *"tomed_attack_ongoing"*
- **Target "romulan star empire":**
  - Trigger event [STH_tomed.14](https://www.stnewhorizons.org/ai/events/STH_tomed.14.md) after 1 days

### Triggers events

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.14.md) (`STH_tomed.14`)

### Flags set

`tomed_attack_ongoing`

## Triggered By (1)

Events that fire this event:

- [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`) - via option 1 "Prepare an attack!"

## Triggers (3)

Events this event fires:

- [`STH_tomed.13`](https://www.stnewhorizons.org/ai/events/STH_tomed.13.md) - from the event's own effects (not a specific option)
- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.14.md) (`STH_tomed.14`) - from option 1
- [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`) <- **this event**

## Flags set by this event

`romulan_tomed_country`, `sth_has_unique_ship_techs`, `stnh_can_build_romulan_hulls`, `stnh_romulan_build_access_bootstrapped`, `tomed_attack_ongoing`, `tomed_incident_planet2_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
