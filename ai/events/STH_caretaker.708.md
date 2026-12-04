# Voyager Destroyed

- **Type:** Event
- **ID:** `STH_caretaker.708`
- **Listed in:** [Events > STH_caretaker](https://www.stnewhorizons.org/ai/events/groups/sth-caretaker.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.708](https://www.stnewhorizons.org/events.html?namespace=STH_caretaker&selectedEvent=STH_caretaker.708)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_caretaker` (faction: generic, category: misc, 137 events)
- **Title:** Voyager Destroyed (text key `STH_caretaker.708.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starship_debris` ([image](https://www.stnewhorizons.org/pictures/starship_debris.webp))
- **Source file:** `STH_caretaker_events.txt`

## Description

The nanoprobe-infused torpedo is fired at the 8472 bio-ship but has little effect on the hostile vessel, which shrugs off the attack before unleashing a deadly barrage of it's own, Voyager's shields begin to fail, Janeway orders the crew to abandon ship, but it is too late as Voyager and her crew are destroyed.

## Options (1)

1. The end of Voyager.

## Option 1 of 1: The end of Voyager.

Button text key: `STH_caretaker.708.a`

**Tooltip:** *This ends the journey home of the USS Voyager, leaving the Borg to tackle the threat of the Undine alone. We shall soon see if this mysterious threat spills out into the Alpha Quadrant.* (key `STH_caretaker.708.a.response`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_caretaker.206](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) after 300 days (random delay up to 60 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"borg_seven_of_nine"* is set
    - **Kill leader:**
      - Show Notification: **yes**
  - Apply opinion modifier *"opinion_borg_target"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - Set Ai Personality: Became The Crisis
  - Activate Crisis Progression: Nemesis Path
  - Apply modifier **"The Undine Crisis"**
- **Random Situation:**
  - **Where:**
    - Is Situation Type: The journey of the lost Voyager
  - Abort Situation: This
- Set country flag *"seven_of_nine_dead"*

### Triggers events

- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)

### Flags set

`seven_of_nine_dead`

## Triggered By (1)

Events that fire this event:

- [An uneasy alliance](https://www.stnewhorizons.org/ai/events/STH_caretaker.706.md) (`STH_caretaker.706`) - via option 1 "Test the Weapon."

## Triggers (1)

Events this event fires:

- [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`) - from option 1

## Event Chain

Part of a chain of 151 events linked by triggering. Chain start: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`); this event is at depth 19.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [... Far as the human eye could see](https://www.stnewhorizons.org/ai/events/STH_caretaker.3.md) (`STH_caretaker.3`)
- depth 1: [Welcome to the Delta Quadrant](https://www.stnewhorizons.org/ai/events/STH_caretaker.10.md) (`STH_caretaker.10`)
- depth 2: [Aunt Adah's Farm](https://www.stnewhorizons.org/ai/events/STH_caretaker.11.md) (`STH_caretaker.11`)
- depth 3: [An intervention](https://www.stnewhorizons.org/ai/events/STH_caretaker.13.md) (`STH_caretaker.13`)
- depth 4: [A debt that can never be repaid](https://www.stnewhorizons.org/ai/events/STH_caretaker.14.md) (`STH_caretaker.14`)
- depth 5: [`STH_caretaker.15`](https://www.stnewhorizons.org/ai/events/STH_caretaker.15.md)
- depth 6: [Incoming Transmission from \[delta_quadrant_hostile_1.GetSpeciesName\].](https://www.stnewhorizons.org/ai/events/STH_caretaker.16.md) (`STH_caretaker.16`)
- depth 7: [`STH_caretaker.21`](https://www.stnewhorizons.org/ai/events/STH_caretaker.21.md)
- depth 8: [Ship Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.1000.md) (`STH_caretaker.1000`)
- depth 9: [Cold Fires - A New Array](https://www.stnewhorizons.org/ai/events/STH_caretaker.102.md) (`STH_caretaker.102`)
- depth 10: [Cold Fires - The Ocampa](https://www.stnewhorizons.org/ai/events/STH_caretaker.103.md) (`STH_caretaker.103`)
- depth 11: [Cold Fires - The Meeting](https://www.stnewhorizons.org/ai/events/STH_caretaker.104.md) (`STH_caretaker.104`)
- depth 12: [The Second Caretaker](https://www.stnewhorizons.org/ai/events/STH_caretaker.105.md) (`STH_caretaker.105`)
- depth 13: [`STH_caretaker.111`](https://www.stnewhorizons.org/ai/events/STH_caretaker.111.md)
- depth 14: [Cold Fires - Time to Go Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.112.md) (`STH_caretaker.112`)
- depth 15: [The Endgame](https://www.stnewhorizons.org/ai/events/STH_caretaker.1005.md) (`STH_caretaker.1005`)
- depth 16: [The Endgame - Home](https://www.stnewhorizons.org/ai/events/STH_caretaker.1006.md) (`STH_caretaker.1006`)
- depth 17: [`STH_caretaker.2000`](https://www.stnewhorizons.org/ai/events/STH_caretaker.2000.md)
- depth 18: [Endgame - The Fluidic Invasion](https://www.stnewhorizons.org/ai/events/STH_caretaker.206.md) (`STH_caretaker.206`)
- depth 19: [Voyager Destroyed](https://www.stnewhorizons.org/ai/events/STH_caretaker.708.md) (`STH_caretaker.708`) <- **this event**

## Flags set by this event

`seven_of_nine_dead`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
