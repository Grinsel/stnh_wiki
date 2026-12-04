# Battle of \[narendra_destination.GetName\]

- **Type:** Event
- **ID:** `STH_klingon_story.3009`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3009](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Battle of \[narendra_destination.GetName\] (text key `STH_klingon_story.3009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_battle_of_narendra_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_narendra_2.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

As \[narendra_ship.GetName\] arrives at the scene of the devastation, it is clear from the ash clouds covering the planets that the attack had been devastating and that the colony would not be able to stand any more of the assault.

Suddenly the \[narendra_ship.GetName\] picks up a decloaking fleet or warbirds on a direct course with the planet, with only the Starfleet ship standing in their way.

The \[narendra_ship.GetName\] must hold the line until help can arrive.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Narendra Planet
  - Remember this as target *"narendra_destination"*
- Set country flag *"narendra_3_ufp_help_arrived"*
- **Create a new country:**
  - Name: Unidentified Attackers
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
  - **Effect:**
    - **Copy Techs From:**
      - **Target:** event_target:romulan_star_empire
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set Graphical Culture: Romulan
  - Set country flag *"romulan_narendra_country"*
  - Remember this globally as target *"romulan_narendra_country"*
  - **Target "united federation of planets":**
    - Establish Communications No Message: Prev
  - **Target "klingon empire":**
    - Establish Communications No Message: Prev
  - **Set Faction Hostility:**
    - Become hostile towards yes
- **Create a new fleet:**
  - Name: Hostile Fleet
  - **Settings:**
    - Is Boss: **yes**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - Set fleet flag *"romulan_narendra_fleet"*
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship II
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Battleship Ia
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Warbird III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Interceptor III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Interceptor III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Interceptor III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Random Existing Design: Bird-of-Prey III
    - Prefix: **yes**
  - Transfer ownership to: Target "romulan narendra country"
  - **Set Location:**
    - **Target:** event_target:narendra_destination
    - +100 Distance
    - Angle:
  - Set Fleet Stance: Aggressive
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - **Every Owned Ship:**
    - Apply modifier **"TNG2"** for -1 days
    - Apply modifier **"Hero Vessel"** for -1 days
  - **The owner:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:RomulanSpecies
      - Name: Telak
      - Gender: Male
      - +7 Skill
  - Assign leader: last_created_leader

## Options (1)

1. All Hands Battle Stations.

## Option 1 of 1: All Hands Battle Stations.

Button text key: `STH_klingon_story.3009.a`

### Effects

- Set global flag *"narendra_3_ongoing"* (600 days)
- **Target "romulan star empire":**
  - Trigger event [STH_klingon_story.3011](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) after 2 days

### Triggers events

- [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`)

### Flags set

`narendra_3_ongoing`

## Triggered By (1)

Events that fire this event:

- [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`) - via option 2 "Maximum Warp."

## Triggers (1)

Events this event fires:

- [Starfleet Intervenes](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3011.md) (`STH_klingon_story.3011`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [`STH_klingon_story.3000`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3000.md)
- depth 5: [Celebration of a Local Hero](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3001.md) (`STH_klingon_story.3001`)
- depth 6: [Disrespect from the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3002.md) (`STH_klingon_story.3002`)
- depth 7: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3004.md) (`STH_klingon_story.3004`)
- depth 8: [\[narendra_planet.GetName\] is under attack!](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3005.md) (`STH_klingon_story.3005`)
- depth 9: [Klingons Call for Help](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3006.md) (`STH_klingon_story.3006`)
- depth 10: [\[This.GetName\] ready to aid the Klingons](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3008.md) (`STH_klingon_story.3008`)
- depth 11: [Battle of \[narendra_destination.GetName\]](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3009.md) (`STH_klingon_story.3009`) <- **this event**

## Flags set by this event

`narendra_3_ongoing`, `narendra_3_ufp_help_arrived`, `romulan_narendra_country`, `romulan_narendra_fleet`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
