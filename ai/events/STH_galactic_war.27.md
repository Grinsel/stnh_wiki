# A declaration of War

- **Type:** Event
- **ID:** `STH_galactic_war.27`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.27](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** A declaration of War (text key `STH_galactic_war.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `cardassian_room` ([image](https://www.stnewhorizons.org/pictures/cardassian_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Federation fools, your attempts to hide your true intentions on \[bw_massacre_planet.GetName\] have not gone unnoticed by the watchful guys of our Cardassian superiors, consider the world of \[bw_massacre_planet.GetName\] and the surrounding colonies of \[ufp_border_planet_01.GetName\], \[ufp_border_planet_02.GetName\], \[ufp_border_planet_03.GetName\], \[ufp_border_planet_014.GetName\] as properties of the Cardassian Union.

You will swiftly experience the might of the Cardassian military forces.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"border_conflict_defender"*
- **Pick a random owned planet:**
  - **Where:**
    - Is Ufp Cardassian Border War Planet: **yes**
  - **The planet:**
    - Set Carrier Flag: Ufp Border Planet 01
  - Remember this as target *"ufp_border_planet_01"*
- **Pick a random owned planet:**
  - **Where:**
    - Is Ufp Cardassian Border War Planet: **yes**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 01
  - **The planet:**
    - Set Carrier Flag: Ufp Border Planet 02
  - Remember this as target *"ufp_border_planet_02"*
- **Pick a random owned planet:**
  - **Where:**
    - Is Ufp Cardassian Border War Planet: **yes**
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 01
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 02
  - **The planet:**
    - Set Carrier Flag: Ufp Border Planet 03
  - Remember this as target *"ufp_border_planet_03"*
- **Pick a random owned planet:**
  - **Where:**
    - Is Ufp Cardassian Border War Planet: **yes**
    - **None of these:**
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 01
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 02
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 03
  - **The planet:**
    - Set Carrier Flag: Ufp Border Planet 04
  - Remember this as target *"ufp_border_planet_04"*
- **Pick a random owned planet:**
  - **Where:**
    - Is Ufp Cardassian Border War Planet: **yes**
    - **None of the following:**
      - **The planet:**
        - Has Carrier Flag: Ufp Border Planet 01
  - **The planet:**
    - Set Carrier Flag: Ufp Border Planet 01
  - Remember this as target *"ufp_border_planet_01"*

## Options (2)

1. Prepare for War.
2. Surrender those systems.

## Option 1 of 2: Prepare for War.

Button text key: `STH_galactic_war.27.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_galactic_war.29](https://www.stnewhorizons.org/ai/events/STH_galactic_war.29.md) after 1 days
  - **Declare War:**
    - **Target:** event_target:united_federation_of_planets
    - Attacker War Goal: Border War
    - Name: Cardassian-Federation Border War
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Federation - Cardassian Border Tension.
    - Abort Situation: This
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "united federation of planets"
      - **None of these:**
        - Is the same as Target "united federation of planets"
    - Trigger event [STH_galactic_war.28](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md)
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"cardassian_union"* is set
      - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_galactic_war.31](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md)

### Triggers events

- [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`)
- [UFP cedes worlds to Cardassia](https://www.stnewhorizons.org/ai/events/STH_galactic_war.29.md) (`STH_galactic_war.29`)
- [Massacre on \[bw_massacre_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md) (`STH_galactic_war.31`)

## Option 2 of 2: Surrender those systems.

Button text key: `STH_galactic_war.27.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_galactic_war.40](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) after 5 days
  - Apply opinion modifier *"opinion_small_boost"* towards Target "united federation of planets"
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Federation - Cardassian Border Tension.
    - -80 Add Situation Progress
- **Every Galaxy Planet:**
  - **Where:**
    - Is owned by Target "united federation of planets"
    - Is Ufp Cardassian Border War Planet: **yes**
  - Transfer ownership to: Target "cardassian union"
  - Apply modifier **"Occupation"** for 3800 days
  - **The star system:**
    - **Starbase:**
      - Transfer ownership to: Target "cardassian union"

### Triggers events

- [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`)

## Triggered By (1)

Events that fire this event:

- [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`) - via option 1 "For the glory of Cardassia."

## Triggers (4)

Events this event fires:

- [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`) - from option 1
- [UFP cedes worlds to Cardassia](https://www.stnewhorizons.org/ai/events/STH_galactic_war.29.md) (`STH_galactic_war.29`) - from option 1
- [Massacre on \[bw_massacre_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md) (`STH_galactic_war.31`) - from option 1
- [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`) - from option 2

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`) <- **this event**

## Flags set by this event

`border_conflict_defender`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
