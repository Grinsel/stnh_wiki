# Commander Gains Trait

- **Type:** Event
- **ID:** `leader.13`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.13](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** Commander Gains Trait (text key `admiral_trait_gain`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `leader_events_1.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The engagement in the \[system.GetName\] system has given rise to unique gene expressions in \[officer.GetName\].

**Condition** (this text is used if):

- **The owner:**
  - Is Robot Empire: **yes**

## Description variant 2 of 3

\[officer.GetName\] has developed a new tactical data set from the feature vectors of the recent combat instance in the \[system.GetName\] system.

**Condition** (this text is used if):

- **The owner:**
  - Has Synthetic Drone Species: **yes**

## Description variant 3 of 3

Commander \[officer.GetName\] ran the engines of \[officer.GetHerHis\] ships to their limits when \[Root.GetName\] disengaged from the recent battle in the \[system.GetName\] system. \[officer.GetSheHeCap\] \[officer.GetHasHave\] learned to squeeze extra speed out of any ships under \[officer.GetHerHis\] command.

**Condition** (this text is used if):

- **The owner:**
  - Does not have a drone authority

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is a normal country
- The leader exists
- **The leader:**
  - Is Stnh Commander: **yes**
  - Num Traits: fewer than 3
  - **None of the following:**
    - Has trait **Lethargic**
    - Has trait **Gale-Speed**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
- **The star system:**
  - Remember this as target *"system"*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **The leader:**
  - Gain trait: **Gale-Speed**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
