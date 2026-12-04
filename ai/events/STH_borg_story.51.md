# STH_borg_story.51

- **Type:** Event
- **ID:** `STH_borg_story.51`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.51](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Create Assimilation Cube Country: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"borg_chosen_target"* is set
  - Remember this globally as target *"borg_target_invasion"*
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - **The planet:**
      - Set Carrier Flag: Borg Planet Target
    - Remember this globally as target *"borg_planet_target"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is Within Borders Of: Event Target:Borg Target Invasion
    - Is not a colony
    - Is not the capital
    - **Distance:**
      - Source: Event Target:Borg Planet Target
      - +3 Min Jumps
      - +4 Max Jumps
  - Remember this globally as target *"borg_target_invasion_destination"*
- **If the following is true:**
  - **Not:** Target "borg target invasion destination" exists
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Is not the capital
      - **Distance:**
        - Source: Event Target:Borg Planet Target
        - +3 Min Jumps
        - +3 Max Jumps
    - Remember this globally as target *"borg_target_invasion_destination"*
- Trigger event [STH_borg_story.52](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) after 30 days

## Triggered By (1)

Events that fire this event:

- [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`) - via option 1 "Assimilate \[borg_target_name_1.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_1.capital_scope.GetName\]. (Player Empire)", option 2 "Assimilate \[borg_target_name_2.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_2.capital_scope.GetName\].", option 3 "Assimilate \[borg_target_name_3.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_3.capital_scope.GetName\].", option 4 "Assimilate \[borg_target_name_4.owner_species.GetBorgSpecies\] homeworld, designation \[borg_target_name_4.capital_scope.GetName\]."

## Triggers (1)

Events this event fires:

- [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
