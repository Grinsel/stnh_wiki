# Civil War!

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.88`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.88](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.88)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Civil War! (text key `STH_MirrorUniverse_event.88.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Three splinter factions have formed against us. The \[terran_rebel_1.GetName\] has formed in the \[terran_rebel_system_1.GetName\] system on the planet \[terran_rebel_planet_1.GetName\] and is led by \[terran_rebel_1.GetRulerTitle\] \[terran_rebel_1.GetRulerName\]. The \[terran_rebel_2.GetName\] has formed in the \[terran_rebel_system_2.GetName\] system on the planet \[terran_rebel_planet_2.GetName\] and is led by \[terran_rebel_2.GetRulerTitle\] \[terran_rebel_2.GetRulerName\]. And the \[terran_rebel_3.GetName\] has formed in the \[terran_rebel_system_3.GetName\] system on the planet \[terran_rebel_planet_3.GetName\] and is led by \[terran_rebel_3.GetRulerTitle\] \[terran_rebel_3.GetRulerName\]. They both believe that the \[Root.GetName\] has become stale and should be replaced by what they perceive to be stronger leadership.

These rebels will need to be crushed swiftly and brutally, to send a message that the \[Root.GetName\] does not tolerate treachery...

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Is not the capital
  - Planet Stability: fewer than 40
  - **The root scope:**
    - **For any owned planet where:**
      - Is not the capital
      - Planet Stability: fewer than 40
      - **Not:** Is the same as PrevPrev
      - **The root scope:**
        - **For any owned planet where:**
          - Is not the capital
          - Planet Stability: fewer than 40
          - **Not:** Is the same as PrevPrev

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Planet Stability: fewer than 40
  - Create Terran Rebel Country: **yes**
  - **The newly created country:**
    - Remember this as target *"terran_rebel_1"*
  - Remember this as target *"terran_rebel_planet_1"*
  - **The star system:**
    - Remember this as target *"terran_rebel_system_1"*
  - Transfer ownership to: last_created_country
  - **The planet:**
    - Set planet flag *"sth_terran_revolt"* (1 days)
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Planet Stability: fewer than 40
    - **Not:**
      - **The planet:**
        - Has Carrier Flag: Sth Terran Revolt
  - Create Terran Rebel Country: **yes**
  - **The newly created country:**
    - Remember this as target *"terran_rebel_2"*
  - Remember this as target *"terran_rebel_planet_2"*
  - **The star system:**
    - Remember this as target *"terran_rebel_system_2"*
  - Transfer ownership to: last_created_country
  - **The planet:**
    - Set planet flag *"sth_terran_revolt"* (1 days)
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
    - Planet Stability: fewer than 40
    - **Not:**
      - **The planet:**
        - Has Carrier Flag: Sth Terran Revolt
  - Create Terran Rebel Country: **yes**
  - **The newly created country:**
    - Remember this as target *"terran_rebel_3"*
  - Remember this as target *"terran_rebel_planet_3"*
  - **The star system:**
    - Remember this as target *"terran_rebel_system_3"*
  - Transfer ownership to: last_created_country

## Options (1)

1. They will all be destroyed!

## Option 1 of 1: They will all be destroyed!

Button text key: `STH_MirrorUniverse_event.88.a`

### Effects

- ***Behind the scenes:***
  - Remove country flag *"terran_civilwar_prebegun"*
  - Set country flag *"recent_civil_war"* (7300 days)

### Flags set

`recent_civil_war`

## Triggered By (1)

Events that fire this event:

- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) (`STH_terranempire_flavour.69`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.69.md) (`STH_terranempire_flavour.69`)
- depth 3: [Civil War!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.88.md) (`STH_MirrorUniverse_event.88`) <- **this event**

## Flags set by this event

`recent_civil_war`, `sth_terran_revolt`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
