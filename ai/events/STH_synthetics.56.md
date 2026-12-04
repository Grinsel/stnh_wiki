# Day of Annihilation

- **Type:** Event
- **ID:** `STH_synthetics.56`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.56](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Day of Annihilation (text key `STH_synthetics.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_synthAttack` ([image](https://www.stnewhorizons.org/pictures/synth_attack.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The crew of La Sirena look on as a giant angry portal opens in the atmosphere of Coppelius. Through the maw appears the first wave of ancient machines, crawling forth like tentacles with a single purpose, to wrap them round all organic life and destroy it.

The ships in the system have the choice stand and fight or live to fight another day for every available ship will be needed if organic life is to survive.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"synthetic_revolution_country"* is set
  - Remember this as target *"synthetic_revolution_country"*
- **Pick a random country:**
  - **Where:**
    - Is Neighbor Of: Event Target:Synthetic Revolution Country
  - Set country flag *"ai_target_1"*
  - Remember this as target *"ai_target_1"*
- **Pick a random country:**
  - **Where:**
    - Is Neighbor Of: Event Target:Synthetic Revolution Country
    - **Not:** Country flag *"ai_target_1"* is set
  - Set country flag *"ai_target_2"*
  - Remember this as target *"ai_target_2"*
- **Pick a random country:**
  - **Where:**
    - Is Neighbor Of: Event Target:Synthetic Revolution Country
    - **None of these:**
      - Country flag *"ai_target_2"* is set
      - Country flag *"ai_target_1"* is set
  - Set country flag *"ai_target_3"*
  - Remember this as target *"ai_target_3"*
- Set global flag *"fallen_empire_synth_invasion_1"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coppola Planet
  - Remember this as target *"coppola_planet"*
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
    - Ideal Planet Class: Class M-O (Temperate)
- **Last Created Species:**
  - Remember this globally as target *"awakened_synthetics"*
- **Create a new country:**
  - Name: The Admonition Machines
  - Type: Fail text
  - Auto Delete: **no**
  - Species: Event Target:Awakened Synthetics
  - Flag:
  - **Effect:**
    - Set Graphical Culture: Fallen Machine Empire 01
    - Set country flag *"awakened_synthetics"*
    - Set country flag *"sth_event_country"*
    - Set country flag *"alpha_beta_empire"*
    - Set country flag *"first_contact_event"*
    - Set country flag *"is_stnh_fallen_empire"*
    - Remember this as target *"awakened_synthetics"*
    - Add Global Ship Design: NAME FE Starbase
    - Stnh Make Awakened Giant: **yes**
  - Ignore Initial Colony Error: **yes**
  - Origin: Machine
  - Authority: Ancient Machine Terror
  - **Ethos:**
    - Ethic: Ancient Machine Consciousness
  - **Civics:**
    - Civic: Technocracy
- **The newly created country:**
  - Remember this as target *"awakened_synthetics"*
  - **Every Playable Country:**
    - Establish Communications No Message: Prev
  - **Set Faction Hostility:**
    - Become hostile towards yes
  - Massive Research Bundle: **yes**
  - Set Fallen Starting Resources: **yes**
  - Apply modifier **"Forgotten Glory"**
  - **Add Casus Belli:**
    - Type: Cb Purification
    - Who: THIS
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
    - **Starbase:**
      - Transfer ownership to: Target "awakened synthetics"
      - Set starbase size: **Starbase (Level IV)**
      - **Set starbase module:**
        - +1 Slot
        - Module: Shipyard
      - **Set starbase module:**
        - +2 Slot
        - Module: Module Shield Borg
      - **Set starbase module:**
        - +3 Slot
        - Module: Missile Battery
- **Every Playable Country:**
  - **Where:**
    - Has communications with Target "synthetic revolution country"
    - **Not:** Is the same as Target "synthetic revolution country"
  - Trigger event [STH_synthetics.101](https://www.stnewhorizons.org/ai/events/STH_synthetics.101.md)
  - Trigger event [STH_synthetics.208](https://www.stnewhorizons.org/ai/events/STH_synthetics.208.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - **The capital planet:**
    - **Create a new fleet:**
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

## Options (1)

1. We must prevail.

## Option 1 of 1: We must prevail.

Button text key: `STH_synthetics.56.a`

### Effects

- Trigger event [STH_synthetics.57](https://www.stnewhorizons.org/ai/events/STH_synthetics.57.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"awakened_synthetics"* is set
  - **The capital planet:**
    - Create Fallen Empire Synth Fleet: **yes**
  - **Declare War:**
    - **Target:** event_target:synthetic_revolution_country
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:ai_target_1
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:ai_target_2
    - Attacker War Goal: Wg Cleansing Vs Fe
  - **Declare War:**
    - **Target:** event_target:ai_target_3
    - Attacker War Goal: Wg Cleansing Vs Fe
- **The newly created fleet:**
  - Set fleet flag *"synth_ai_start_fleet"*
- End event chain: *"picard_1_chain"*
- Trigger event [STH_synthetics.102](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) after 30 days

### Triggers events

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.57.md) (`STH_synthetics.57`)
- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`)

### Flags set

`synth_ai_start_fleet`

## Triggered By (3)

Events that fire this event:

- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`) - via option 2 "Attempt to persuade the Androids against the plan.", option 3 "We will face any threat you can throw at us.", option 4 "Do this and we will destroy you."
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.52.md) (`STH_synthetics.52`) - via option 3 "Reconsider your decision.", option 4 "We will face any threat you can throw at us."
- [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.53.md) (`STH_synthetics.53`) - via option 2 "Reconsider your actions.", option 3 "We will face any threat you can throw at us."

## Triggers (4)

Events this event fires:

- [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.57.md) (`STH_synthetics.57`) - from option 1
- [Planet of Androids found on Coppelius](https://www.stnewhorizons.org/ai/events/STH_synthetics.101.md) (`STH_synthetics.101`) - from the event's own effects (not a specific option)
- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`) - from option 1
- [The Old Machines](https://www.stnewhorizons.org/ai/events/STH_synthetics.208.md) (`STH_synthetics.208`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The Day of Judgement](https://www.stnewhorizons.org/ai/events/STH_synthetics.51.md) (`STH_synthetics.51`)
- depth 8: [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`ai_target_1`, `ai_target_2`, `ai_target_3`, `alpha_beta_empire`, `awakened_synthetics`, `fallen_empire_synth_invasion_1`, `first_contact_event`, `is_stnh_fallen_empire`, `sth_event_country`, `synth_ai_start_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
