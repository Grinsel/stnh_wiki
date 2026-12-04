# Commander Gains Trait

- **Type:** Event
- **ID:** `leader.14`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.14](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.14)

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
  - Has Organic Drone Species: **yes**

## Description variant 2 of 3

\[officer.GetName\] has developed a new tactical data set from the feature vectors of the recent combat instance in the \[system.GetName\] system.

**Condition** (this text is used if):

- **The owner:**
  - Has Synthetic Drone Authority: **yes**

## Description variant 3 of 3

Commander \[officer.GetName\] appears to have grown distant and depressed since \[officer.GetHerHis\] defeat in the recent battle that took place in the \[system.GetName\] system. The officers under \[officer.GetHerHis\] command report that the Commander no longer performs \[officer.GetHerHis\] duties with the same gusto as before.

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
    - Has trait **Gale-Speed**
    - Has trait **Lethargic**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
- **The star system:**
  - Remember this as target *"system"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The leader:**
  - Gain trait: **Lethargic**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
