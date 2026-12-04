# STH_galactic_war.47

- **Type:** Event
- **ID:** `STH_galactic_war.47`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.47](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.47)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "united federation of planets"
    - Is Ufp Cardassian Border War Planet: **yes**
    - **Not:** Has Carrier Flag: Cardassian Victory World
  - Set Carrier Flag: Dmz Selected System
  - **The star system:**
    - Set star flag *"dmz_selected_system"*
- Create Dmz Zone: **yes**
- **The newly created country:**
  - **If the following is true:**
    - Country type is **Demilitarized Zone**
  - **Then do:**
    - Set variable *"demilitarized_zoneDurationYears"* = 10
  - Remember this as target *"dmzTemp"*
- **For every country:**
  - **Where:**
    - Is a normal country
    - Has communications with The root scope
    - Has communications with The root scope -> The source
  - Trigger event [STH_galactic_war.35](https://www.stnewhorizons.org/ai/events/STH_galactic_war.35.md)

## Triggered By (1)

Events that fire this event:

- [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) (`STH_galactic_war.42`) - via option 1 "Accept the proposal."

## Triggers (1)

Events this event fires:

- [Demilitarised Zone Created](https://www.stnewhorizons.org/ai/events/STH_galactic_war.35.md) (`STH_galactic_war.35`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`)
- depth 3: [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) (`STH_galactic_war.42`)
- depth 4: [`STH_galactic_war.47`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.47.md) <- **this event**

## Flags set by this event

`dmz_selected_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
