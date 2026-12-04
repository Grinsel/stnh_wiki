# Machine Invasions Begins

- **Type:** Event
- **ID:** `STH_synthetics.201`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.201](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Machine Invasions Begins (text key `STH_synthetics.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_synthAttack` ([image](https://www.stnewhorizons.org/pictures/synth_attack.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

Reports are coming in across multiple systems that portals are opening up in the skies above many different worlds and through those portals come a race of sentient machines with the intent to wipe out all organic life in the galaxy.

Now is the time of major and minor powers to come together and defend against this threat.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppola Planet
  - Remember this globally as target *"coppola_planet"*
- Set global flag *"fallen_empire_synth_invasion_2"*
- **Create a new species:**
  - Class: Machine
  - Portrait: Synth Ai
  - Homeworld: Event Target:Coppola Planet
  - Namelist: AI
  - **Traits:**
    - Trait: Quick Learners
    - Trait: Strong
    - Trait: Intelligent
    - Trait: Cybernetic
- **Last Created Species:**
  - Remember this globally as target *"awakened_synthetics"*
- **Create a new country:**
  - Name: The Admonition Machines
  - Type: Fail text
  - Ignore Initial Colony Error: **yes**
  - Auto Delete: **no**
  - Species: Event Target:Awakened Synthetics
  - Flag:
  - **Effect:**
    - Set Graphical Culture: Fallen Machine Empire 01
    - Set country flag *"awakened_synthetics"*
    - Set country flag *"alpha_beta_empire"*
    - Set country flag *"first_contact_event"*
    - Set country flag *"is_stnh_fallen_empire"*
    - Remember this as target *"awakened_synthetics"*
    - Set country flag *"sth_event_country"*
    - Stnh Make Awakened Giant: **yes**
    - Add Global Ship Design: NAME Omega
    - Add Global Ship Design: Alpha
    - Add Global Ship Design: Beta
    - Add Global Ship Design: Gamma
    - Add Global Ship Design: NAME Sigma
    - Add Global Ship Design: NAME FE Starbase
  - Origin: Elder Race
  - Authority: Machine Intelligence
  - **Civics:**
    - Civic: Reactivated Custodian Matrix
    - Civic: Fallen Machine Intelligence
  - **Ethos:**
    - Ethic: Ancient Machine Consciousness
- **The newly created country:**
  - Remember this as target *"awakened_synthetics"*
  - **Every Playable Country:**
    - Establish Communications No Message: Event Target:Awakened Synthetics
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Gain Engineering Research +10000, Physics Research +10000, Society Research +10000, Influence +10000
  - Set Fallen Starting Resources: **yes**
  - Apply modifier **"Forgotten Glory"**
  - **Add Casus Belli:**
    - Type: Cb Purification
    - Who: Event Target:Synthetic Revolution Country
    - `days = -1`
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppola Planet
  - Transfer ownership to: Target "awakened synthetics"
  - Set Capital: **yes**
  - **Generate Starting Pops:**
    - +4000 Pops Species 1
    - Pops Ethic 1: Egalitarian
  - Generate Fallen Empire Start Buildings: **yes**
  - **The star system:**
    - **Create a new fleet:**
      - Name: Admonition AI Invasion Fleet
      - **Settings:**
        - Spawn Debris: **yes**
    - **The newly created fleet:**
      - Transfer ownership to: Target "awakened synthetics"
      - **Create a new ship:**
        - Name:
        - Design: Alpha
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Gamma
        - Graphical Culture: Fallen Machine Empire 01
      - Set Location: Event Target:Coppola Planet
      - **Queue Actions:**
        - **Find Closest Planet:**
          - **Found Planet:**
            - Move To: THIS
- **Pick a random system:**
  - **Where:**
    - Star flag *"android_homeworld"* is set
  - **If the following is true:**
    - starbase exists
  - **Then do:**
    - **Starbase:**
      - **The fleet:**
        - Destroy Fleet: This
  - **Otherwise:**
    - **Create Starbase:**
      - Size: Starbase (Level IV)
      - Owner: Event Target:Awakened Synthetics
- **Random Galaxy Planet:**
  - **Where:**
    - Is not the capital
  - Set Carrier Flag: Fallen Empire Synth Spawn
  - **The star system:**
    - **Create a new fleet:**
      - Name: Admonition AI Invasion Fleet
      - **Settings:**
        - Ai Ignore Strength: **yes**
    - **The newly created fleet:**
      - Transfer ownership to: Target "awakened synthetics"
      - **Create a new ship:**
        - Name:
        - Design: Alpha
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Gamma
        - Graphical Culture: Fallen Machine Empire 01
      - **Queue Actions:**
        - **Find Closest Planet:**
          - **Found Planet:**
            - Move To: THIS
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "klingon empire"
  - **Create a new fleet:**
    - Name: Admonition AI Invasion Fleet
    - **Settings:**
      - Ai Ignore Strength: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: Target "awakened synthetics"
    - **Create a new ship:**
      - Name:
      - Design: Alpha
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Gamma
      - Graphical Culture: Fallen Machine Empire 01
    - **Queue Actions:**
      - **Find Closest Planet:**
        - **Found Planet:**
          - Move To: THIS
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "the dominion"
  - **Create a new fleet:**
    - Name: Admonition AI Invasion Fleet
    - **Settings:**
      - Ai Ignore Strength: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: Target "awakened synthetics"
    - **Create a new ship:**
      - Name:
      - Design: Alpha
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Gamma
      - Graphical Culture: Fallen Machine Empire 01
    - **Queue Actions:**
      - **Find Closest Planet:**
        - **Found Planet:**
          - Move To: THIS
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "vidiian sodality"
  - **Create a new fleet:**
    - Name: Admonition AI Invasion Fleet
    - **Settings:**
      - Ai Ignore Strength: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: Target "awakened synthetics"
    - **Create a new ship:**
      - Name:
      - Design: Alpha
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Gamma
      - Graphical Culture: Fallen Machine Empire 01
    - **Queue Actions:**
      - **Find Closest Planet:**
        - **Found Planet:**
          - Move To: THIS
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "romulan star empire"
  - **Create a new fleet:**
    - Name: Admonition AI Invasion Fleet
    - **Settings:**
      - Ai Ignore Strength: **yes**
  - **The newly created fleet:**
    - Transfer ownership to: Target "awakened synthetics"
    - **Create a new ship:**
      - Name:
      - Design: Alpha
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Beta
      - Graphical Culture: Fallen Machine Empire 01
    - **Create a new ship:**
      - Name:
      - Design: Gamma
      - Graphical Culture: Fallen Machine Empire 01
    - **Queue Actions:**
      - **Find Closest Planet:**
        - **Found Planet:**
          - Move To: THIS
- **Repeat while:**
  - `count = 2`
  - **Pick a random system:**
    - **Where:**
      - **None of these:**
        - Is owned by Target "romulan star empire"
        - Is owned by Target "united federation of planets"
        - Is owned by Target "klingon empire"
    - **Create a new fleet:**
      - Name: Admonition AI Invasion Fleet
      - **Settings:**
        - Ai Ignore Strength: **yes**
    - **The newly created fleet:**
      - Transfer ownership to: Target "awakened synthetics"
      - **Create a new ship:**
        - Name:
        - Design: Alpha
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Beta
        - Graphical Culture: Fallen Machine Empire 01
      - **Create a new ship:**
        - Name:
        - Design: Gamma
        - Graphical Culture: Fallen Machine Empire 01
      - **Queue Actions:**
        - **Find Closest Planet:**
          - **Found Planet:**
            - Move To: THIS

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"coppelius_attack_defended"*

### Flags set

`coppelius_attack_defended`

## Triggered By (3)

Events that fire this event:

- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`) - via option 1 "Understood."
- [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.210.md) (`STH_synthetics.210`) - via option 1 "Prepare for the attack."
- [Coppelius Colony Destroyed](https://www.stnewhorizons.org/ai/events/STH_synthetics.212.md) (`STH_synthetics.212`) - via option 1 "Well done."

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)
- depth 8: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`)
- depth 9: [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.201.md) (`STH_synthetics.201`) <- **this event**

## Flags set by this event

`alpha_beta_empire`, `awakened_synthetics`, `coppelius_attack_defended`, `fallen_empire_synth_invasion_2`, `first_contact_event`, `is_stnh_fallen_empire`, `sth_event_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
