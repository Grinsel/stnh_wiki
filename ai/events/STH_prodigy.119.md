# Supernova Part II

- **Type:** Event
- **ID:** `STH_prodigy.119`
- **Listed in:** [Events > STH_prodigy](https://www.stnewhorizons.org/ai/events/groups/sth-prodigy.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.119](https://www.stnewhorizons.org/events.html?namespace=STH_prodigy&selectedEvent=STH_prodigy.119)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_prodigy` (faction: generic, category: story, 89 events)
- **Title:** Supernova Part II (text key `STH_prodigy.119.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_prodigy_crew` ([image](https://www.stnewhorizons.org/pictures/prodigy_crew.webp))
- **Source file:** `STH_prodigy_story_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

As Dal guides the Protostar clear of the battle zone, knowing that at least the outbound communications from the Protostar will not be able to impact any of the inbound ships.

The compromised fleet begins to power up its weapons ready to target the new fleet.

## Description variant 2 of 4

As the Protostar begins its final auto-destruct sequence the young crew climbs into the escape pods, at least the destruction of their ship will help safeguard the lives on the ships heading towards them.

The compromised fleet begins to power up its weapons ready to target the new fleet.

## Description variant 3 of 4

As the Protostar limps away from the battle site, its comm channel still broadcasting the Living Constructs dangerous virus, Dal can only hope that the damage will be limited by the distance the Protostar has now traveled from the battlezone.

On the viewscreen he can see the compromised fleet begins to power up its weapons ready to target the new fleet.

## Description variant 4 of 4

Failure to prevent the communications from leaving the Protostar risks infecting further ships with the Constructs Virus, but the untimely destruction of the Protostar might at the very least restrict the impact of the Living Construct.

The compromised fleet begins to power up its weapons ready to target the new fleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Prodigy Return Location
  - Remember this globally as target *"prodigy_return_location"*

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_prodigy.119.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Prodigy Return Location
  - **Create a new country:**
    - Name: The Diviners War
    - Type: Faction
    - Auto Delete: **no**
    - Species: Event Target:Vau NakatSpecies
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Vau Nakat.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Horizontal Stripe.Dds
      - **Colors:**
        - customcolor1972
        - customcolor1942
        - null
        - null
    - **Effect:**
      - Set country flag *"sth_event_country"*
      - Set country flag *"the_diviners_country"*
      - Remember this globally as target *"the_diviners_country"*
      - **Set Faction Hostility:**
        - Become hostile towards yes
      - Establish Communications No Message: Root.Owner
      - Establish Communications No Message: Event Target:Vau Nakat Order
      - **Copy Techs From:**
        - **Target:** root
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_diviners_country"* is set
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"prodigy_situation_comms_broke"* is set
  - **Then do:**
    - **Create a new fleet:**
      - Name: Compromised Fleet
      - **Settings:**
        - Can Disband: **no**
        - Can Change Composition: **no**
        - Can Change Leader: **no**
        - Uses Naval Capacity: **no**
      - **Effect:**
        - Transfer ownership to: Target "the diviners country"
        - Set fleet flag *"the_diviners_country_fleet"*
        - Remember this as target *"the_diviners_country_fleet"*
        - **Create a new ship:**
          - Name:
          - Design: Constitution-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Sovereign Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Galaxy Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Voyager-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Intrepid-Class Special Mission
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Set Location:**
          - **Target:** event_target:prodigy_return_location
          - +5 Distance
          - +100 Angle
  - **Otherwise:**
    - **Create a new fleet:**
      - Name: Compromised Fleet
      - **Settings:**
        - Can Disband: **no**
        - Can Change Composition: **no**
        - Can Change Leader: **no**
        - Uses Naval Capacity: **no**
      - **Effect:**
        - Transfer ownership to: Target "the diviners country"
        - Set fleet flag *"the_diviners_country_fleet"*
        - Remember this as target *"the_diviners_country_fleet"*
        - **Create a new ship:**
          - Name:
          - Design: Constitution-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Sovereign Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Sovereign Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Galaxy Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Voyager-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **no**
        - **Create a new ship:**
          - Name:
          - Design: Constitution-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Excelsior Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Sovereign Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Sovereign Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Galaxy Class
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Reliant
          - Graphical Culture: In Federation
          - Prefix: **yes**
        - **Create a new ship:**
          - Name:
          - Design: Voyager-Class Refit
          - Graphical Culture: In Federation
          - Prefix: **no**
        - **Set Location:**
          - **Target:** event_target:prodigy_return_location
          - +5 Distance
          - +100 Angle
- **The newly created fleet:**
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"prodigy_situation_diviner_alive"* is set
  - **Then do:**
    - **Every Owned Ship:**
      - Apply modifier **"No Retreat"** for -1 days
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_diviners_country"* is set
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:Vau NakatSpecies
        - Name: The Diviner
        - +10 Skill
        - **Effect:**
          - Remember this as target *"the_diviner"*
    - Assign leader: Target "the diviner"

### Flags set

`sth_event_country`, `the_diviners_country`, `the_diviners_country_fleet`

## Triggered By (1)

Events that fire this event:

- [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`) - via option 1 "The fleets are on a collision course."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Supernova](https://www.stnewhorizons.org/ai/events/STH_prodigy.101.md) (`STH_prodigy.101`)
- depth 1: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.117.md) (`STH_prodigy.117`)
- depth 2: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.118.md) (`STH_prodigy.118`)
- depth 3: [Supernova Part II](https://www.stnewhorizons.org/ai/events/STH_prodigy.119.md) (`STH_prodigy.119`) <- **this event**

## Flags set by this event

`sth_event_country`, `the_diviners_country`, `the_diviners_country_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
