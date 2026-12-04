# The Reman Free State

- **Type:** Event
- **ID:** `STH_nemesis.53`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.53](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.53)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** The Reman Free State (text key `STH_nemesis.53.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_scimitar2` ([image](https://www.stnewhorizons.org/pictures/scimitar2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

After years of struggle against the Romulans, the people of Remus can finally call themselves free, having won their independence from the Star Empire. They were granted the planet \[reman_new_world.GetName\] as part of a historic treaty with the Romulan \[romulan_star_empire.GetRulerTitle\] \[romulan_star_empire.GetRulerName\]. Time will now see how the Reman's fare in the future.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"nemesis_reman_free_state_created"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"reman_free_state"* is set
- Target "romulan star empire" exists
- **Target "romulan star empire":**
  - **For any owned planet where:**
    - Is a colony

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"nemesis_reman_free_state_created"*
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
    - Set country flag *"botf_minor"*
    - Remember this globally as target *"reman_free_state"*
    - Set country flag *"sth_event_country"*
- **The newly created country:**
  - Set country flag *"reman_free_state"*
  - Remember this globally as target *"reman_free_state"*
  - Establish Communications No Message: Event Target:Romulan Star Empire
  - Apply modifier **"Reman Free States"**
  - Apply modifier **"A Free Romulan People"** for 5000 days
  - **Copy Techs From:**
    - **Target:** event_target:romulan_star_empire
  - **Create a new leader:**
    - Class: Random Ruler
    - Species: Event Target:RemanSpecies
    - Name: The Viceroy
    - +3 Skill
  - Gain Unity +3000, Alloys +15000, Minerals +20000, Energy Credits +25000, Trained Officers +5000, Dilithium +10000, Food +20000, Supplies +17000, Influence +1000, Topaline +500, Trellium-D +1000, Duranium Plates +500, Deuterium +500
- **If the following is true:**
  - **Target "romulan star empire":**
    - **For any owned planet where:**
      - Has Carrier Flag: Planet Nimbus III
- **Then do:**
  - **Target "romulan star empire":**
    - **Pick a random owned planet:**
      - **Where:**
        - Has Carrier Flag: Planet Nimbus III
      - Remember this globally as target *"reman_new_world"*
- **Otherwise, if:**
  - **Target "romulan star empire":**
    - **For any owned planet where:**
      - Is a colony
      - **None of these:**
        - Has Carrier Flag: Planet Romulus
        - Has Carrier Flag: Planet Romii
        - Has Carrier Flag: Planet Remus
        - Has Carrier Flag: Planet Terix
- **Then do:**
  - **Target "romulan star empire":**
    - **Pick a random owned planet:**
      - **Where:**
        - Is a colony
        - **None of these:**
          - Has Carrier Flag: Planet Romulus
          - Has Carrier Flag: Planet Romii
          - Has Carrier Flag: Planet Remus
          - Has Carrier Flag: Planet Terix
      - Remember this globally as target *"reman_new_world"*
- **Otherwise, if:**
  - **Target "romulan star empire":**
    - **For any owned planet where:**
      - Has Carrier Flag: Planet Remus
- **Then do:**
  - **Target "romulan star empire":**
    - **Pick a random owned planet:**
      - **Where:**
        - Has Carrier Flag: Planet Remus
      - Remember this globally as target *"reman_new_world"*
- **Otherwise:**
  - **Target "romulan star empire":**
    - **Pick a random owned planet:**
      - **Where:**
        - Is a colony
      - Remember this globally as target *"reman_new_world"*
- **Target "reman new world":**
  - **Every Owned Pop Group:**
    - **Where:**
      - **Not:** Species class is **Humanoid**
    - **Set Citizenship Type:**
      - Type: Undesirables
    - **Set Purge Type:**
      - Type: Displacement
  - **Repeat while:**
    - `count = 2`
    - **Create Pop Group:**
      - Species: Event Target:RemanSpecies
  - Transfer ownership to: Target "reman free state"
  - Set Capital: **yes**
  - Rename to **"Shinzon"**
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Transfer ownership to: Target "reman free state"

## Options (1)

1. Welcome to the Reman Free States.

## Option 1 of 1: Welcome to the Reman Free States.

Button text key: `STH_nemesis.53.a`

### Effects

- **For every country:**
  - **Where:**
    - Has communications with Target "romulan star empire"
  - Trigger event [STH_nemesis.55](https://www.stnewhorizons.org/ai/events/STH_nemesis.55.md) after 4 days
  - Establish Communications No Message: Event Target:Reman Free State
  - **Establish Contact:**
    - Who: Event Target:Reman Free State
    - Location: Event Target:Reman Free State.Capital Scope
- **Pick a random country:**
  - **Where:**
    - Country flag *"reman_free_state"* is set
  - +0.04 Create Fleet From Naval Cap
  - **Create a new fleet:**
    - Name: Reman 1st Fleet
    - **Settings:**
      - Can Upgrade: **yes**
      - Can Disband: **yes**
      - Can Change Composition: **yes**
      - Can Change Leader: **yes**
      - Uses Naval Capacity: **no**
  - **The newly created fleet:**
    - Transfer ownership to: Target "reman free state"
    - **Create a new ship:**
      - Name: Shinzon II
      - Design: Scimitar
      - Prefix: **yes**
    - **Set Location:**
      - **Target:** event_target:reman_free_state.capital_scope
      - +100 Distance
      - Angle:

### Triggers events

- [Reman freedom granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.55.md) (`STH_nemesis.55`)

## Triggered By (3)

Events that fire this event:

- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`) - via option 3 "Set the Remans free to fend for themselves."
- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`) - via option 2 "We will support your independence."
- [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`) - via option 1 "Understood."

## Triggers (1)

Events this event fires:

- [Reman freedom granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.55.md) (`STH_nemesis.55`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `botf_minor`, `nemesis_reman_free_state_created`, `reman_free_state`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
