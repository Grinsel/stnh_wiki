# Empire in revolt!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.12`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.12](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Empire in revolt! (text key `STH_MirrorUniverse_tng_event.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_terranSpeech` ([image](https://www.stnewhorizons.org/pictures/terranSpeech.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

Our decision to refuse plans to reform the Terran Empire has not been met with universal agreement, a faction of our leadership has split from our ranks to form the Terran Imperium claiming to be the true successor to the great Terran Empire of old and have declared war against us.

This is a dark day for us as we fight for the future of our resistance movement.

## Options (1)

1. We will prevail!

## Option 1 of 1: We will prevail!

Button text key: `STH_MirrorUniverse_tng_event.12.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Is a colony
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
      - **The planet:**
        - Has Carrier Flag: Sol Earth Luna
  - **Create Rebels:**
    - Name: Terran Imperium
    - Authority: Imperial
    - **Civics:**
      - Civic: Relentless Conquest
      - Civic: The Strongest Survives
      - Civic: Distinguished Admiralty
    - Species: Event Target:HumanSpecies
    - **Ethos:**
      - Ethic: Fanatic Militarist
      - Ethic: Xenophobe
    - Origin: Fanatic Imperialism
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: TerranEmpire.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - red
        - black
        - null
        - null
    - **Effect:**
      - Set country flag *"rebel_empire\_"*
      - *@root = true*
      - Apply modifier **"TNG Era Major Empire"** for -1 days
      - Set Graphical Culture: Terran
      - Set Country Type: Fail text
      - Remember this globally as target *"terran_imperium"*
      - Gain Minerals +7500, Energy Credits +7500, Food +7500, Supplies +5000, Alloys +5000, Pergium +500, Deuterium +500, Dilithium +500, Trained Officers +5000, Magnesite +500, Influence +500, Unity +5000
      - Establish Communications No Message: Event Target:Terran Empire
      - **Declare War:**
        - **Target:** event_target:terran_empire
        - Attacker War Goal: Wg Independence
      - +0.4 Create Fleet From Naval Cap
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"terran_hero_of_old"* is set
  - Transfer ownership to: Target "terran imperium"
  - Remember this as target *"terran_hero_of_old2"*
- **For every owned leader:**
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - Transfer ownership to: Target "terran imperium"
- **Pick a random country:**
  - **Where:**
    - Country flag *"terran_imperium"* is set
  - Assign leader: Target "terran hero of old2"

### Flags set

`rebel_empire_`

## Triggered By (1)

Events that fire this event:

- [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`) - via option 2 "Remove this fool from my sight."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)
- depth 6: [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`)
- depth 7: [Lost Relic of the Empire](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.7.md) (`STH_MirrorUniverse_tng_event.7`)
- depth 8: [The ISS Charon](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.8.md) (`STH_MirrorUniverse_tng_event.8`)
- depth 9: [A Mirror Reforged](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.11.md) (`STH_MirrorUniverse_tng_event.11`)
- depth 10: [Empire in revolt!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.12.md) (`STH_MirrorUniverse_tng_event.12`) <- **this event**

## Flags set by this event

`rebel_empire_`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
