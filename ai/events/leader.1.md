# Promising Officer

- **Type:** Event
- **ID:** `leader.1`
- **Listed in:** [Events > leader](https://www.stnewhorizons.org/ai/events/groups/leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.1](https://www.stnewhorizons.org/events.html?namespace=leader&selectedEvent=leader.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `leader` (faction: generic, category: misc, 20 events)
- **Title:** Promising Officer (text key `leader.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `leader_events_1.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[officer.GetName\] was elevated to \[GetLeaderStatusAdjCap\] status following observations of their heightened responses during the \[ship.GetName\]'s recent engagement in the \[system.GetName\] system.

**Condition** (this text is used if):

- Has Organic Drone Species: **yes**

## Description variant 2 of 3

\[officer.GetName\] has been moved up the chain of command as a result of its successful handling of increased processing load during the \[ship.GetName\]'s battle in the \[system.GetName\] system.

**Condition** (this text is used if):

- Is a Machine Empire

## Description variant 3 of 3

Captain \[officer.GetName\], the commanding officer of the \[ship.GetName\], served with distinction during the recent engagement that took place in the \[system.GetName\] system. The Admiralty on \[Root.Capital.GetName\], recognizing the qualities of a promising flag officer, has decided to promote the Captain to the rank of full commander.

**Condition** (this text is used if):

- Does not have a drone authority

## Trigger Conditions

The event can only fire if:

- Is a normal country
- Is not an Assimilator
- **Count Owned Leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - Count: fewer than 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROM:**
  - **The star system:**
    - Remember this as target *"system"*
- **Pick a random owned ship:**
  - **Where:**
    - **The fleet:**
      - Is the same as FROMFROM
  - Remember this as target *"ship"*
- **Randomly choose one of:**
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Gale-Speed
        - Trait: Aggressive
        - Trait: Eager 2
    - **The newly created leader:**
      - Remember this as target *"officer"*
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Aggressive
        - Trait: Engineer
    - **The newly created leader:**
      - Remember this as target *"officer"*
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Fleet Logistician
        - Trait: Cautious
    - **The newly created leader:**
      - Remember this as target *"officer"*
  - **25:**
    - **Create a new leader:**
      - Class: Commander
      - Species: Owner Species
      - Name:
      - +2 Skill
      - **Traits:**
        - Trait: Scout
        - Trait: Trickster
    - **The newly created leader:**
      - Remember this as target *"officer"*

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

**Tooltip:** *A new Commander joins our ranks.* (key `new_admiral`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
