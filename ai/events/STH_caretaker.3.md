# ... Far as the human eye could see

- **Type:** Event
- **ID:** `STH_caretaker.3`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.3](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** ... Far as the human eye could see (text key `STH_caretaker.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:caretaker_start_location`
- **Picture:** `sth_GFX_evt_starfleetVoyager` ([image](https://www.stnewhorizons.org/pictures/starfleetVoyager.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

Suddenly a blinding burst of light fills the screen onboard the USS Voyager, someone reports a massive displacement wave inbound. With nowhere to run the Captain orders the crew to brace for impact.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **50:**
    - Set country flag *"VOY_Health_good"*
  - **40:**
    - Set country flag *"VOY_Health_bad"*

## Options (3)

1. Brace for impact!
2. Brace for impact!
3. Brace for impact!

## Option 1 of 3: Brace for impact!

Button text key: `STH_caretaker.3.a`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"voyager"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This
    - **Start Situation:**
      - Type: The journey of the lost Voyager
      - **Target:** root.capital_scope

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Option 2 of 3: Brace for impact!

Button text key: `STH_caretaker.3.a`

### Shows if

The option is only shown if:

- Country flag *"romulan_star_empire"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"havra"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Option 3 of 3: Brace for impact!

Button text key: `STH_caretaker.3.a`

### Shows if

The option is only shown if:

- Country flag *"cardassian_union"* is set

### Effects

- Trigger event [STH_caretaker.10](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) after 1 days
- ***Behind the scenes:***
  - **The owner:**
    - **Pick a random owned fleet:**
      - **Where:**
        - Fleet flag *"vetar"* is set
      - **The fleet:**
        - **If the following is true:**
          - The leader exists
        - **Then do:**
          - **The leader:**
            - Unassign leader
            - Exile leader as: voyager_ship_leader
        - Delete Fleet: This

### Triggers events

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)

## Triggers (1)

Events this event fires:

- [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`) <- **this event**
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 2: [Open Fire on the Caretaker Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.12.md) (`STH_caretaker.12`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.17`](https://www.stnewhorizons.org/ai/events/STH_caretaker.17.md)
- depth 7: [`STH_caretaker.20`](https://www.stnewhorizons.org/ai/events/STH_caretaker.20.md)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 7: [`STH_caretaker.22`](https://www.stnewhorizons.org/ai/events/STH_caretaker.22.md)
- depth 7: [`STH_caretaker.23`](https://www.stnewhorizons.org/ai/events/STH_caretaker.23.md)
- depth 7: [`STH_caretaker.24`](https://www.stnewhorizons.org/ai/events/STH_caretaker.24.md)
- depth 7: [`STH_caretaker.25`](https://www.stnewhorizons.org/ai/events/STH_caretaker.25.md)
- depth 7: [`STH_caretaker.26`](https://www.stnewhorizons.org/ai/events/STH_caretaker.26.md)
- depth 8: [The adventure continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.18.md) (`STH_caretaker.18`)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 8: [Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1001.md) (`STH_caretaker.1001`)
- depth 8: [Caretaker - The Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.1002.md) (`STH_caretaker.1002`)
- depth 9: [Basics](https://www.stnewhorizons.org/ai/events/STH_caretaker.40.md) (`STH_caretaker.40`)
- depth 10: [Distress Call](https://www.stnewhorizons.org/ai/events/STH_caretaker.41.md) (`STH_caretaker.41`)
- depth 10: [The next adventure awaits](https://www.stnewhorizons.org/ai/events/STH_caretaker.73.md) (`STH_caretaker.73`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.42.md) (`STH_caretaker.42`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.43.md) (`STH_caretaker.43`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.44.md) (`STH_caretaker.44`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.45.md) (`STH_caretaker.45`)
- depth 11: [Ambush](https://www.stnewhorizons.org/ai/events/STH_caretaker.46.md) (`STH_caretaker.46`)
- depth 11: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.74.md) (`STH_caretaker.74`)
- depth 12: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.47.md) (`STH_caretaker.47`)
- depth 11: [Cold Fires](https://www.stnewhorizons.org/ai/events/STH_caretaker.100.md) (`STH_caretaker.100`)
- depth 12: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.75.md) (`STH_caretaker.75`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.48.md) (`STH_caretaker.48`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.49.md) (`STH_caretaker.49`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.50.md) (`STH_caretaker.50`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.51.md) (`STH_caretaker.51`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.52.md) (`STH_caretaker.52`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.53.md) (`STH_caretaker.53`)
- depth 13: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.54.md) (`STH_caretaker.54`)
- depth 10: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.101.md) (`STH_caretaker.101`)
- depth 12: [Equinox](https://www.stnewhorizons.org/ai/events/STH_caretaker.150.md) (`STH_caretaker.150`)
- depth 13: [A Derelict Ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.76.md) (`STH_caretaker.76`)
- depth 13: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.77.md) (`STH_caretaker.77`)
- depth 14: [Marooned on a hostile planet](https://www.stnewhorizons.org/ai/events/STH_caretaker.55.md) (`STH_caretaker.55`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 13: [Equinox - Under Attack](https://www.stnewhorizons.org/ai/events/STH_caretaker.151.md) (`STH_caretaker.151`)
- depth 14: [Greetings from the Think Tank](https://www.stnewhorizons.org/ai/events/STH_caretaker.82.md) (`STH_caretaker.82`)
- depth 14: [North West Passage](https://www.stnewhorizons.org/ai/events/STH_caretaker.78.md) (`STH_caretaker.78`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.56.md) (`STH_caretaker.56`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.57.md) (`STH_caretaker.57`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.58.md) (`STH_caretaker.58`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.59.md) (`STH_caretaker.59`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.60.md) (`STH_caretaker.60`)
- depth 15: [Marooned - looking for shelter](https://www.stnewhorizons.org/ai/events/STH_caretaker.61.md) (`STH_caretaker.61`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 14: [Equinox - A Moral Decision](https://www.stnewhorizons.org/ai/events/STH_caretaker.152.md) (`STH_caretaker.152`)
- depth 13: [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.83.md) (`STH_caretaker.83`)
- depth 13: [The Scorpion - The escape](https://www.stnewhorizons.org/ai/events/STH_caretaker.84.md) (`STH_caretaker.84`)
- depth 15: [Science Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.79.md) (`STH_caretaker.79`)
- depth 15: [Security Officer's death](https://www.stnewhorizons.org/ai/events/STH_caretaker.80.md) (`STH_caretaker.80`)
- depth 14: [Basics - Rescue at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.62.md) (`STH_caretaker.62`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 15: [Equinox - Dissent](https://www.stnewhorizons.org/ai/events/STH_caretaker.153.md) (`STH_caretaker.153`)
- depth 15: [Equinox - Home, the Bad Way](https://www.stnewhorizons.org/ai/events/STH_caretaker.154.md) (`STH_caretaker.154`)
- depth 15: [Equinox - Righting a Wrong](https://www.stnewhorizons.org/ai/events/STH_caretaker.155.md) (`STH_caretaker.155`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.90.md) (`STH_caretaker.90`)
- depth 15: [Basics - a new home](https://www.stnewhorizons.org/ai/events/STH_caretaker.63.md) (`STH_caretaker.63`)
- depth 13: [Basics - Retaking the ship](https://www.stnewhorizons.org/ai/events/STH_caretaker.64.md) (`STH_caretaker.64`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.92.md) (`STH_caretaker.92`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.65.md) (`STH_caretaker.65`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.66.md) (`STH_caretaker.66`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.67.md) (`STH_caretaker.67`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.68.md) (`STH_caretaker.68`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.69.md) (`STH_caretaker.69`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.70.md) (`STH_caretaker.70`)
- depth 12: [Basics - The ship is ours](https://www.stnewhorizons.org/ai/events/STH_caretaker.71.md) (`STH_caretaker.71`)
- depth 12: [The Pain Continues](https://www.stnewhorizons.org/ai/events/STH_caretaker.106.md) (`STH_caretaker.106`)
- depth 11: [Cold Fires - Suspiria](https://www.stnewhorizons.org/ai/events/STH_caretaker.109.md) (`STH_caretaker.109`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 11: [Basics - conclusion](https://www.stnewhorizons.org/ai/events/STH_caretaker.72.md) (`STH_caretaker.72`)
- depth 11: [The Pain Increases](https://www.stnewhorizons.org/ai/events/STH_caretaker.107.md) (`STH_caretaker.107`)
- depth 12: [Cold Fires - Suspiria's Offer](https://www.stnewhorizons.org/ai/events/STH_caretaker.999.md) (`STH_caretaker.999`)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 13: [Cold Fires - The Next Chapter](https://www.stnewhorizons.org/ai/events/STH_caretaker.113.md) (`STH_caretaker.113`)
- depth 10: [...Almost Too Much to Handle](https://www.stnewhorizons.org/ai/events/STH_caretaker.108.md) (`STH_caretaker.108`)
- depth 13: [`STH_caretaker.114`](https://www.stnewhorizons.org/ai/events/STH_caretaker.114.md)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 9: [Cold Fires - The End](https://www.stnewhorizons.org/ai/events/STH_caretaker.110.md) (`STH_caretaker.110`)
- depth 13: [The Ocampan Renaissance](https://www.stnewhorizons.org/ai/events/STH_caretaker.115.md) (`STH_caretaker.115`)
- depth 13: [The Ocampan Renaissance](https://www.stnewhorizons.org/ai/events/STH_caretaker.116.md) (`STH_caretaker.116`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 17: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.41.md) (`STH_hero_leader.41`)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.37.md) (`STH_hero_leader.37`)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.38.md) (`STH_hero_leader.38`)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.39.md) (`STH_hero_leader.39`)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.40.md) (`STH_hero_leader.40`)
- depth 18: [Hero of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_hero_leader.42.md) (`STH_hero_leader.42`)
- depth 18: [`STH_hero_leader.44`](https://www.stnewhorizons.org/ai/events/STH_hero_leader.44.md)
- depth 19: [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_hero_leader.45.md) (`STH_hero_leader.45`)
- depth 19: [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_hero_leader.46.md) (`STH_hero_leader.46`)
- depth 2: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.4.md) (`STH_caretaker.4`)
- depth 12: [The Phage](https://www.stnewhorizons.org/ai/events/STH_caretaker.91.md) (`STH_caretaker.91`)
- depth 13: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.4.md) (`STH_vidiian_story.4`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.5.md) (`STH_vidiian_story.5`)
- depth 14: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.6.md) (`STH_vidiian_story.6`)
- depth 14: [`STH_vidiian_story.2`](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.2.md)
- depth 15: [A cure at last](https://www.stnewhorizons.org/ai/events/STH_caretaker.81.md) (`STH_caretaker.81`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.109.md) (`STH_vidiian_mechanics.109`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.12.md) (`STH_vidiian_story.12`)
- depth 15: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.3.md) (`STH_vidiian_story.3`)
- depth 16: [Scientists have arrived...](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.106.md) (`STH_vidiian_mechanics.106`)
- depth 16: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.13.md) (`STH_vidiian_story.13`)
- depth 16: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.14.md) (`STH_vidiian_story.14`)
- depth 16: [`STH_vidiian_story.15`](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.15.md)
- depth 16: [Nucleogenic Aliens Defeated](https://www.stnewhorizons.org/ai/events/STH_caretaker.157.md) (`STH_caretaker.157`)
- depth 16: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.212.md) (`STH_caretaker.212`)
- depth 16: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.214.md) (`STH_caretaker.214`)
- depth 17: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.105.md) (`STH_vidiian_mechanics.105`)
- depth 17: [The test subjects have escaped!](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.107.md) (`STH_vidiian_mechanics.107`)
- depth 17: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.108.md) (`STH_vidiian_mechanics.108`)
- depth 17: [The Phage](https://www.stnewhorizons.org/ai/events/STH_vidiian_story.11.md) (`STH_vidiian_story.11`)
- depth 17: [`STH_caretaker.213`](https://www.stnewhorizons.org/ai/events/STH_caretaker.213.md)
- depth 17: [The Undine Rifts](https://www.stnewhorizons.org/ai/events/STH_caretaker.215.md) (`STH_caretaker.215`)
- depth 18: [`STH_vidiian_mechanics.104`](https://www.stnewhorizons.org/ai/events/STH_vidiian_mechanics.104.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.205.md) (`STH_caretaker.205`)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.209.md) (`STH_caretaker.209`)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.211.md) (`STH_caretaker.211`)
- depth 19: [Endgame - Victory](https://www.stnewhorizons.org/ai/events/STH_caretaker.208.md) (`STH_caretaker.208`)
- depth 19: [`STH_caretaker.210`](https://www.stnewhorizons.org/ai/events/STH_caretaker.210.md)
- depth 19: [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`)
- depth 20: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_caretaker.204.md) (`STH_caretaker.204`)
- depth 20: [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`)
- depth 21: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.202.md) (`STH_caretaker.202`)
- depth 21: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.203.md) (`STH_caretaker.203`)
- depth 21: [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.705.md) (`STH_caretaker.705`)
- depth 21: [Collective Fury](https://www.stnewhorizons.org/ai/events/STH_caretaker.707.md) (`STH_caretaker.707`)
- depth 21: [Voyager Victorious](https://www.stnewhorizons.org/ai/events/STH_caretaker.709.md) (`STH_caretaker.709`)
- depth 22: [Endgame - Staging Ground](https://www.stnewhorizons.org/ai/events/STH_caretaker.201.md) (`STH_caretaker.201`)
- depth 22: [The enemy of my enemy...](https://www.stnewhorizons.org/ai/events/STH_caretaker.703.md) (`STH_caretaker.703`)
- depth 22: [Contact established, with the Borg](https://www.stnewhorizons.org/ai/events/STH_caretaker.704.md) (`STH_caretaker.704`)
- depth 22: [Borg Betrayal](https://www.stnewhorizons.org/ai/events/STH_caretaker.710.md) (`STH_caretaker.710`)
- depth 23: [Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.200.md) (`STH_caretaker.200`)
- depth 23: [Inbound Psysic Message](https://www.stnewhorizons.org/ai/events/STH_caretaker.702.md) (`STH_caretaker.702`)
- depth 23: [Borg Drones Killed](https://www.stnewhorizons.org/ai/events/STH_caretaker.711.md) (`STH_caretaker.711`)
- depth 23: [A single Drone Survives](https://www.stnewhorizons.org/ai/events/STH_caretaker.712.md) (`STH_caretaker.712`)
- depth 24: [The Scorpion](https://www.stnewhorizons.org/ai/events/STH_caretaker.701.md) (`STH_caretaker.701`)
- depth 24: [Seven of Nine](https://www.stnewhorizons.org/ai/events/STH_caretaker.713.md) (`STH_caretaker.713`)
- depth 25: [The Scorpion](https://www.stnewhorizons.org/ai/events/STH_caretaker.700.md) (`STH_caretaker.700`)

## Flags set by this event

`VOY_Health_bad`, `VOY_Health_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
