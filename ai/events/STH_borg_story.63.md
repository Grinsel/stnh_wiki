# \[Root.capital_scope.GetName\] has fallen

- **Type:** Event
- **ID:** `STH_borg_story.63`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.63](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.63)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** \[Root.capital_scope.GetName\] has fallen (text key `STH_borg_story.63.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_EarthAssimilated1` ([image](https://www.stnewhorizons.org/pictures/EarthAssimilated1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The unthinkable has happened, the seat of power and the birthplace of our civilisation has fallen. Our efforts to halt the invasion have failed and we have lost contact with the squad and must presume the worst. The Borg will consolidate their power and begin the process of assimilating the population and our technologies, we must regroup and rebuild our forces to retake our homeworld. We must not let this defeat bring us to our knees.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"borg_359_event"*
- Remove global flag *"borg_invasion_ongoing"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Borg Target World
  - Remember this as target *"borg_target_world"*
- **Target "borg target world":**
  - **Add Threat:**
    - Who: Event Target:BorgCollective
    - `amount = 15`
  - Assimilate Planet: **yes**
  - Transfer ownership to: Target "borgCollective"
  - **The star system -> Starbase:**
    - Transfer ownership to: Target "borgCollective"
  - **Target "borgCollective":**
    - Trigger event [STH_borg_story.65](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) after 1 days
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
  - **Random Owned Pop Group:**
    - **Where:**
      - **Not:** Has trait **Assimilated**
    - **Assimilate Pop:**
      - Assimilator: Root
- **If the following is true:**
  - Is AI-controlled
  - **Not:** Is at war with Target "borgCollective"
- **Then do:**
  - **Declare War:**
    - **Target:** event_target:borgCollective
    - Name: Homeworld Reclamation War
    - Attacker War Goal: Wg Borg Assimilation Defence

## Options (1)

1. This will not defeat us.

## Option 1 of 1: This will not defeat us.

Button text key: `STH_borg_story.63.a`

### Effects

- Set country flag *"previous_borg_victim"*
- Set country flag *"lost_homeworld_to_borg"*
- Remove country flag *"failed_to_stop_borg_cube"*
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Is Neighbor Of: Event Target:Borg Target Invasion
      - **None of these:**
        - Is the same as Target "borg target invasion"
        - Is the same as Target "borgCollective"
    - Trigger event [STH_borg_story.66](https://www.stnewhorizons.org/ai/events/STH_borg_story.66.md) after 4 days

### Triggers events

- [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.66.md) (`STH_borg_story.66`)

### Flags set

`lost_homeworld_to_borg`, `previous_borg_victim`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Borg Target World
  - Remove planet flag *"borg_target_world"*

## Triggers (2)

Events this event fires:

- [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`) - from the event's own effects (not a specific option)
- [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.66.md) (`STH_borg_story.66`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[Root.capital_scope.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/STH_borg_story.63.md) (`STH_borg_story.63`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[Root.capital_scope.GetName\] has fallen](https://www.stnewhorizons.org/ai/events/STH_borg_story.63.md) (`STH_borg_story.63`) <- **this event**
- depth 1: [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.65.md) (`STH_borg_story.65`)
- depth 1: [Planetary Assimilation Underway](https://www.stnewhorizons.org/ai/events/STH_borg_story.66.md) (`STH_borg_story.66`)

## Flags set by this event

`lost_homeworld_to_borg`, `previous_borg_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
