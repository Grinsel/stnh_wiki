# Reman's battle for indepance

- **Type:** Event
- **ID:** `STH_nemesis.100`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.100](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman's battle for indepance (text key `STH_nemesis.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_scimitar2` ([image](https://www.stnewhorizons.org/pictures/scimitar2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

\[Root.GetRulerTitle\] we have concerning news, those foul beasts from Remus have turned their backs on us and have dared to declare war against us in a bid to gain their independence. We have mobilized our fleets and will crush these foul beasts and return them to that black rock from which they came.

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Planet Remus

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Remus
  - Remember this as target *"remus"*
- **Target "remus":**
  - **Create a new country:**
    - Name: Reman Free States
    - Ship Prefix: IRW
    - Type: Fail text
    - Auto Delete: **no**
    - Name List: Reman
    - Ignore Initial Colony Error: **yes**
    - Species: Event Target:RemanSpecies
    - **Flag:**
      - **Icon:**
        - Category: Zoological
        - File: Flag Zoological 7.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle.Dds
      - **Colors:**
        - black
        - green
        - null
        - null
    - **Ethos:**
      - Ethic: Militarist
    - Authority: Oligarchic
    - Origin: Militaristic
    - **Effect:**
      - Set Graphical Culture: Reman 01
      - Set country flag *"reman_free_state"*
      - Set country flag *"alpha_beta_empire"*
      - Set country flag *"sth_event_country"*
      - Set country flag *"botf_minor"*
      - Remember this globally as target *"reman_free_state"*
      - **Copy Techs From:**
        - **Target:** event_target:romulan_star_empire
      - Apply modifier **"A Free Romulan People"** for 5000 days
      - Gain Unity +3000, Alloys +15000, Minerals +20000, Energy Credits +25000, Trained Officers +5000, Dilithium +10000, Food +20000, Supplies +17000, Influence +1000, Topaline +500, Trellium-D +1000, Duranium Plates +500, Deuterium +500
  - Transfer ownership to: Target "reman free state"
  - **Create a new army:**
    - Owner: THIS
    - Type: Bajoran Militia
    - Species: Owner Species
  - **Create a new army:**
    - Owner: THIS
    - Type: Deep Strike Commandos
    - Species: Owner Species
  - **Create a new army:**
    - Owner: THIS
    - Type: Mobile Energy Artillery
    - Species: Owner Species
  - **Target "reman free state":**
    - Establish Communications No Message: Root
    - Establish Communications No Message: Event Target:Romulan Star Empire
    - **Copy Techs From:**
      - **Target:** event_target:romulan_star_empire
      - **Except:**
    - **Add Casus Belli:**
      - Type: Cb Civil War Rebel
      - Who: Root
      - `days = 10000`
    - **Declare War:**
      - **Target:** root
      - Name: Reman War Of Independance
      - Attacker War Goal: Wg Civil War Rebel
    - Apply modifier **"Reman Free States"**
    - Apply modifier **"A Free Romulan People"** for 5000 days
    - **Create a new leader:**
      - Class: Commander
      - Species: Event Target:HumanSpecies
      - Gender: Male
      - Name: Shinzon
      - +4 Skill
      - +27 Set Age
      - **Traits:**
        - Trait: Fleeting
        - Trait: Unyielding
      - **Effect:**
        - Change Leader Portrait: CharShinzon
    - **The newly created leader:**
      - Remember this as target *"shinzon_leader"*
      - Set leader flag *"shinzon"*
      - Set leader flag *"shinzon_rebel_leader"*
    - **Create a new fleet:**
      - Name: Shinzon'S Rebellion
      - **Settings:**
        - Can Upgrade: **yes**
        - Can Disband: **no**
        - Can Change Composition: **yes**
        - Can Change Leader: **yes**
        - Uses Naval Capacity: **no**
    - **The newly created fleet:**
      - Transfer ownership to: Target "romulan star empire"
      - **Create a new ship:**
        - Name: IRW Scimitar
        - Random Existing Design: Scimitar
        - Graphical Culture: Romulan
        - Prefix: **no**
      - Transfer ownership to: Target "reman free state"
      - **Set Location:**
        - **Target:** event_target:remus
        - +100 Distance
        - Angle:
      - **The owner:**
        - **Create a new leader:**
          - Class: Commander
          - Species: Event Target:HumanSpecies
          - Gender: Male
          - Name: Shinzon
          - +4 Skill
          - +27 Set Age
          - **Traits:**
            - Trait: Fleeting
            - Trait: Unyielding
          - **Effect:**
            - Change Leader Portrait: CharShinzon
      - Assign leader: last_created_leader
      - Set Fleet Stance: Aggressive
      - Set fleet flag *"shinzon_rebellion_fleet_1"*
      - +500 Set Aggro Range
      - Set Aggro Range Measure From: Self
      - Trigger event [STH_nemesis.22](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
    - **Pick a random owned ship:**
      - **Where:**
        - Ship size is **Scimitar**
        - Is owned by Target "shinzon rebellion country"
      - Apply modifier **"Dedicated Named Vessel"** for -1 days
      - Apply modifier **"Scimitar"** for -1 days
  - **Create a new fleet:**
    - Name: Reman Attack Fleet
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
      - Design: Reman Battleship
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Battleship
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Battleship
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Battleship
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey III
      - Graphical Culture: Romulan
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Bird-of-Prey III
      - Graphical Culture: Romulan
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Cruiser
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Destroyer
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Destroyer
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Destroyer
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Destroyer
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - **Create a new ship:**
      - Name:
      - Design: Reman Destroyer
      - Graphical Culture: Reman 01
      - Prefix: **yes**
    - Transfer ownership to: Target "reman free state"
    - **Set Location:**
      - **Target:** event_target:remus
      - +100 Distance
      - Angle:
    - Set Fleet Stance: Aggressive
    - +500 Set Aggro Range
    - Set Aggro Range Measure From: Self
    - Set fleet flag *"reman_rebel_fleet_1"*

## Options (1)

1. War.

## Option 1 of 1: War.

Button text key: `STH_nemesis.100.a`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with The root scope
    - **Not:** Is the same as The root scope
  - Trigger event [STH_nemesis.101](https://www.stnewhorizons.org/ai/events/STH_nemesis.101.md) after 2 days
- **Create a new fleet:**
  - Name: Reman Attack Fleet
  - **Settings:**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "reman free state"
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Battleship
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Cruiser
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Create a new ship:**
    - Name:
    - Design: Reman Destroyer
    - Graphical Culture: Reman 01
    - Prefix: **yes**
  - **Set Location:**
    - **Target:** event_target:remus
    - +100 Distance
    - Angle:
  - Set Fleet Stance: Aggressive
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - Set fleet flag *"reman_rebel_fleet_1"*
- **Create a new fleet:**
  - Name: Shinzon'S Rebellion
  - **Settings:**
    - Can Upgrade: **yes**
    - Can Disband: **no**
    - Can Change Composition: **yes**
    - Can Change Leader: **yes**
    - Uses Naval Capacity: **no**
- **The newly created fleet:**
  - Transfer ownership to: Target "romulan star empire"
  - **Create a new ship:**
    - Name: IRW Scimitar
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **no**
  - **Create a new ship:**
    - Name: IRW Sythe
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **no**
  - **Create a new ship:**
    - Name: IRW Slazh
    - Random Existing Design: Scimitar
    - Graphical Culture: Romulan
    - Prefix: **no**
  - Transfer ownership to: Target "reman free state"
  - **Set Location:**
    - **Target:** event_target:remus
    - +100 Distance
    - Angle:
  - Set Fleet Stance: Aggressive
  - Set fleet flag *"shinzon_rebellion_fleet_1"*
  - +500 Set Aggro Range
  - Set Aggro Range Measure From: Self
  - Trigger event [STH_nemesis.22](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)

### Triggers events

- [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- [Remans declare war!](https://www.stnewhorizons.org/ai/events/STH_nemesis.101.md) (`STH_nemesis.101`)

### Flags set

`reman_rebel_fleet_1`, `shinzon_rebellion_fleet_1`

## Triggered By (3)

Events that fire this event:

- [`STH_nemesis.33`](https://www.stnewhorizons.org/ai/events/STH_nemesis.33.md) - via its own effects (not a specific option)
- [`STH_nemesis.34`](https://www.stnewhorizons.org/ai/events/STH_nemesis.34.md) - via its own effects (not a specific option)
- [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`) - via option 5 "Reject the mission."

## Triggers (2)

Events this event fires:

- [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md) - from option 1
- [Remans declare war!](https://www.stnewhorizons.org/ai/events/STH_nemesis.101.md) (`STH_nemesis.101`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`)
- depth 6: [`STH_nemesis.22`](https://www.stnewhorizons.org/ai/events/STH_nemesis.22.md)
- depth 7: [Reman's battle for indepance](https://www.stnewhorizons.org/ai/events/STH_nemesis.100.md) (`STH_nemesis.100`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `botf_minor`, `reman_free_state`, `reman_rebel_fleet_1`, `shinzon`, `shinzon_rebel_leader`, `shinzon_rebellion_fleet_1`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
