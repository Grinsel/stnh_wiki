# Message from the Klingons

- **Type:** Event
- **ID:** `STH_dominion_story.325`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.325](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.325)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Message from the Klingons (text key `STH_dominion_story.325.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Greetings \[Root.GetName\] allies, great songs will be sung of the upcoming battles that we shall face as friends and the halls of Sto-vo-kor will be ready to celebrate the honoured dead.

The changelings will wish they never set foot in the Alpha Quadrant!

To War, for today is a good day to die.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this globally as target *"planet_bajor"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"martokLeader"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Legendary Leader
      - Species: Event Target:KlingonSpecies
      - Name: Martok
      - Gender: Male
      - +37 Set Age
      - +4 Skill
      - **Traits:**
        - Trait: Fleet Logistician
        - Trait: Security Chief
        - Trait: House of Martok
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"martokLeader"*
        - Kdf Hero Recruit Message: **yes**
        - Change Leader Portrait: CharMartok
        - Set leader flag *"leader_klingon_house_martok"*
        - Set leader flag *"leader_klingon_house_selected"*
        - Set leader flag *"stnh_hero_leader"*
        - **Change Leader Birthday:**
          - BIRTHDAY: 2297
    - **The newly created leader:**
      - Remember this as target *"martok_leader"*
  - **If the following is true:**
    - **None of the following:**
      - **For any owned leader where:**
        - Leader flag *"gowronLeader"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Legendary Leader
      - Species: Event Target:KlingonSpecies
      - Name: Gowron
      - Gender: Male
      - +35 Set Age
      - +4 Skill
      - **Traits:**
        - Trait: Glory Seeker
        - Trait: House of Gowron
      - **Effect:**
        - Recruitable: **yes**
        - Set leader flag *"gowronLeader"*
        - Kdf Hero Recruit Message: **yes**
        - Set leader flag *"leader_klingon_house_gowron"*
        - Set leader flag *"leader_klingon_house_selected"*
        - Change Leader Portrait: CharGowron
        - Set leader flag *"stnh_hero_leader"*
        - **Change Leader Birthday:**
          - BIRTHDAY: 2300
    - **The newly created leader:**
      - Remember this as target *"gowronLeader"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Has Total Skill: more than 4
      - **Modifier:**
        - `factor = 4`
        - Has Total Skill: more than 3
      - **Modifier:**
        - `factor = 20`
        - Is Hero: **yes**
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"martokLeader"* is set
      - **Modifier:**
        - `factor = 100`
        - Leader flag *"gowronLeader"* is set
    - Remember this as target *"selected_leader"*

## Options (1)

1. Red Alert.

## Option 1 of 1: Red Alert.

Button text key: `STH_dominion_story.325.a`

### Effects

- Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "klingon empire"
- **Target "klingon empire":**
  - Apply opinion modifier *"opinion_aided_us_in_battle"* towards Target "united federation of planets"
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
    - Assign leader: Target "martok leader"
    - Set Location: Event Target:Planet Bajor
    - Set fleet flag *"klingons_to_bajor"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
    - Set Location: Event Target:Planet Bajor
    - Set fleet flag *"klingons_to_bajor"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
    - Set Location: Event Target:Planet Bajor
    - Set fleet flag *"klingons_to_bajor"*
  - **Pick a random owned fleet:**
    - **Where:**
      - Ship class is **Military Ship**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Great House Starbase**
    - Set Location: Event Target:Planet Bajor
    - Set fleet flag *"klingons_to_bajor"*
  - **For every owned fleet:**
    - **Where:**
      - **Not:** Fleet flag *"klingons_to_bajor"* is set
      - Ship class is **Military Ship**
    - **Randomly choose one of:**
      - **60:**
      - **40:**
        - **Auto Move To Planet:**
          - **Target:** event_target:planet_bajor
          - Clear Auto Move On Arrival: **yes**
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - **For every owned fleet:**
      - **Where:**
        - Fleet flag *"dominion_invasion_fleet"* is set
      - Set Home Base: Event Target:Dominion War Home Base
      - **Auto Move To Planet:**
        - **Target:** event_target:planet_bajor
        - Clear Auto Move On Arrival: **yes**

### Flags set

`klingons_to_bajor`

## Triggered By (1)

Events that fire this event:

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [Message from the Klingons](https://www.stnewhorizons.org/ai/events/STH_dominion_story.325.md) (`STH_dominion_story.325`) <- **this event**

## Flags set by this event

`gowronLeader`, `klingons_to_bajor`, `leader_klingon_house_gowron`, `leader_klingon_house_martok`, `leader_klingon_house_selected`, `martokLeader`, `stnh_hero_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
