# The Birth of Space Piracy

- **Type:** Event
- **ID:** `pirate.7`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.7](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** The Birth of Space Piracy (text key `pirate.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `GFX_evt_machine_space_battle` ([image](https://www.stnewhorizons.org/pictures/machine_space_battle.webp))
- **Source file:** `pirate_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

A small group of malfunctioning units have separated themselves from the main intelligence of the \[Root.GetName\], and sought refuge on the periphery of our space. These units have become irredeemably corrupted, and they now use crude spacecraft to raid our space for spare parts and resources.

**Condition** (this text is used if):

- **Not:** Has origin **Storm Chasers**

## Description variant 2 of 2

Space pirates! Even the thought is a thrill, and a group calling themselves \[pirate_band.GetName\] have turned their sights on us.

While we can respect their choice of lifestyle, the effect it's having on our trade networks is less ideal.

**Condition** (this text is used if):

- Has origin **Storm Chasers**

## Trigger Conditions

The event can only fire if:

- Country type is **Fail text**
- **Not:** Country flag *"birth_of_piracy"* is set
- The capital planet exists
- **Has Monthly Income:**
  - Resource: Trade
  - Value: more than 100

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"pirates_spawned"* (3600 days)
- Set country flag *"birth_of_piracy"*
- Set country flag *"pirate_encountered"*
- **The capital planet:**
  - Remember this as target *"capital"*
  - **The star system:**
    - Remember this as target *"capital_system"*
- Remember this as target *"pirate_target"*
- **Owner Species:**
  - Remember this as target *"owner_species"*
- **Random System Within Border:**
  - **Where:**
    - Is On Border: **yes**
  - **Random Neighbor System:**
    - **Where:**
      - Has no owner
    - Remember this as target *"pirate_system"*
    - Create Normal Pirate Country: **yes**
    - Create Pirate Fleet: **yes**

## Options (2)

1. They must be dealt with.
2. Most unfortunate.

## Option 1 of 2: They must be dealt with.

Button text key: `pirate.50.a`

### Shows if

The option is only shown if:

- **Not:** Has origin **Storm Chasers**

## Option 2 of 2: Most unfortunate.

Button text key: `pirate.2.j.storm`

### Shows if

The option is only shown if:

- Has origin **Storm Chasers**

## Triggered By (1)

Events that fire this event:

- [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.1.md) (`pirate.1`)
- depth 1: [Rogue Units](https://www.stnewhorizons.org/ai/events/pirate.6.md) (`pirate.6`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.7.md) (`pirate.7`) <- **this event**
- depth 1: [Rogue Jem'Hadar](https://www.stnewhorizons.org/ai/events/pirate.8.md) (`pirate.8`)

## Flags set by this event

`birth_of_piracy`, `pirate_encountered`, `pirates_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
