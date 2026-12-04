# Commander Loses Trait

- **Type:** Event
- **ID:** `leader.9`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.9](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** Commander Loses Trait (text key `admiral_trait_loss`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `leader_events_1.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

The battle in the \[system.GetName\] system has caused behavioral anomalies within \[officer.GetName\] to subside.

**Condition** (this text is used if):

- Country flag *"undine_vanguard"* is set OR Country flag *"the_borg_collective"* is set OR Has authority type **Hive Mind**

## Description variant 2 of 3

Following the recent combat instance in the \[system.GetName\] system, \[officer.GetName\] has revised its engagement protocols.

**Condition** (this text is used if):

- Has Synthetic Drone Authority: **yes**

## Description variant 3 of 3

After the recent victory of \[From.From.GetName\] in the \[system.GetName\] system, Commander \[officer.GetName\] is displaying a lot more energy and initiative than before. \[officer.GetHerHisCap\] performance has improved significantly.

**Condition** (this text is used if):

- Does not have a drone authority

## Trigger Conditions

The event can only fire if:

- Is a normal country
- **FROMFROM:**
  - The leader exists
  - **The leader:**
    - Has trait **Lethargic**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **The leader:**
    - Remember this as target *"officer"*
  - **The star system:**
    - Remember this as target *"system"*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

### Effects

- **FROMFROM:**
  - **The leader:**
    - Lose trait: **Lethargic**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
