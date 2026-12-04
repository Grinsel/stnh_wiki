# Et in Arcadia Ego

- **Type:** Event
- **ID:** `STH_synthetics.42`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.42](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Et in Arcadia Ego (text key `STH_synthetics.42.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_coppeliusBattle` ([image](https://www.stnewhorizons.org/pictures/coppeliusBattle.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The Zhat Vash fleet has arrived in the Ghulion system with the intent of destroying all life on the planet. The commander of the fleet, a General Oh, claims that the synthetic life on the planet below will cause the destruction of all organic life and that they must be stopped at any cost. This is the sworn mission of the Zhat Vash and their final battle in an ongoing war that has been waged in the shadows for centuries.

The fleet contains a transport ship equipped with explosives, should that ship reach the planet Coppelius the damage could be catastrophic depending on how well the crew of La Sirena can defend the small colony of androids.

The final battle against the Zhat Vash is beginning.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"sth_synthetics_coppelius_romulan_player"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppola Planet
  - Remember this globally as target *"coppelius_planet"*
- Set country flag *"coppelius_attack_arrived"*
- **Create a new country:**
  - Name: Zhat Vash
  - Ship Prefix: IRW
  - Type: Faction
  - Auto Delete: **no**
  - Species: Event Target:RomulanSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Romulan1.Dds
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
  - **Effect:**
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"zhat_vash_war_country"*
  - Remember this globally as target *"zhat_vash_war_country"*
  - **Every Playable Country:**
    - Establish Communications No Message: Root.Owner
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Zhat Vash
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "zhat vash war country"
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar D'Deridex
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Liss
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Valdore-Class Special Mission
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Liss
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Dair
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Tal'Shiar T'Liss
    - Prefix: **yes**
  - **Set Location:**
    - **Target:** event_target:coppelius_planet
    - +300 Distance
    - Angle:
  - Set fleet flag *"zhat_vash_war_country_fleet"*
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:RomulanSpecies
      - Gender: Female
      - Name: Narissa
      - +5 Skill
      - **Traits:**
        - Trait: Zhat Vash Operative
  - Assign leader: last_created_leader
  - Set Fleet Stance: Aggressive
  - **Queue Actions:**
    - Move To: Event Target:Coppelius Planet
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
- **Create a new fleet:**
  - Name: Zhat Vash Bombing Fleet 1
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Construction Ship
    - Prefix: **yes**
  - Transfer ownership to: Target "zhat vash war country"
  - **Set Location:**
    - **Target:** event_target:coppelius_planet
    - +300 Distance
    - Angle:
  - Set fleet flag *"zhat_vash_war_bomber"*
  - Set Fleet Stance: Passive
  - **Queue Actions:**
    - Move To: Event Target:Coppelius Planet
    - **Effect:**
      - Id: STH Synthetics.42.Effect.1
      - **Random Galaxy Planet:**
        - **Where:**
          - Has Carrier Flag: Planet Coppelius
        - **Carrier Event:**
          - Id: STH Synthetics.43
          - `days = 2`
- **Create a new fleet:**
  - Name: Zhat Vash Bombing Fleet 2
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Construction Ship
    - Prefix: **yes**
  - Transfer ownership to: Target "zhat vash war country"
  - **Set Location:**
    - **Target:** event_target:coppelius_planet
    - +300 Distance
    - Angle:
  - Set fleet flag *"zhat_vash_war_bomber"*
  - Set Fleet Stance: Passive
  - **Queue Actions:**
    - Move To: Event Target:Coppelius Planet
    - **Effect:**
      - Id: STH Synthetics.42.Effect.2
      - **Random Galaxy Planet:**
        - **Where:**
          - Has Carrier Flag: Planet Coppelius
        - **Carrier Event:**
          - Id: STH Synthetics.43
          - `days = 2`

## Options (1)

1. All hands to battle stations.

## Option 1 of 1: All hands to battle stations.

Button text key: `STH_synthetics.42.a`

## Triggered By (1)

Events that fire this event:

- [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`) - via option 1 "Understood.", option 3 "This is just a story."

## Event Chain

Part of a chain of 35 events linked by triggering. Chain start: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Solar flare causes system wide damage](https://www.stnewhorizons.org/ai/events/STH_admonition.103.md) (`STH_admonition.103`)
- depth 1: [Romulan star goes Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.136.md) (`STH_admonition.136`)
- depth 2: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.122.md) (`STH_admonition.122`)
- depth 3: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.124.md) (`STH_admonition.124`)
- depth 4: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.125.md) (`STH_admonition.125`)
- depth 5: [Children of \[romulan_nova_rescue_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_admonition.126.md) (`STH_admonition.126`)
- depth 6: [`STH_synthetics.1`](https://www.stnewhorizons.org/ai/events/STH_synthetics.1.md)
- depth 7: [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`)
- depth 8: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.34.md) (`STH_synthetics.34`)
- depth 9: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`)
- depth 10: [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.36.md) (`STH_synthetics.36`)
- depth 11: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.37.md) (`STH_synthetics.37`)
- depth 12: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.40.md) (`STH_synthetics.40`)
- depth 13: [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`)
- depth 14: [Et in Arcadia Ego](https://www.stnewhorizons.org/ai/events/STH_synthetics.42.md) (`STH_synthetics.42`) <- **this event**

## Flags set by this event

`coppelius_attack_arrived`, `sth_event_country`, `zhat_vash_war_bomber`, `zhat_vash_war_country`, `zhat_vash_war_country_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
