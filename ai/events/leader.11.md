# Commander Gains Trait

- **Type:** Event
- **ID:** `leader.11`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.11](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.11)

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
  - Has authority type **Hive Mind**

## Description variant 2 of 3

\[officer.GetName\] has developed a new tactical data set from the feature vectors of the recent combat instance in the \[system.GetName\] system.

**Condition** (this text is used if):

- **The owner:**
  - Has authority type **Machine Intelligence**

## Description variant 3 of 3

After the recent defeat in the \[system.GetName\] system, Commander \[officer.GetName\] seems to have become more skittish and self-doubting. It has become clear that the Commander is no longer capable of commanding as large formations as before.

**Condition** (this text is used if):

- **The owner:**
  - **None of these:**
    - Has authority type **Hive Mind**
    - Has authority type **Machine Intelligence**

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country type is **Fail text**
- The leader exists
- **The leader:**
  - Num Traits: fewer than 3
  - Is Stnh Commander: **yes**
  - **None of these:**
    - Has trait **Fleet Organizer**
    - Has trait **Unyielding**
    - Has trait **Unyielding II**
    - Has trait **Nervous**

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
  - Gain trait: **Nervous**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
