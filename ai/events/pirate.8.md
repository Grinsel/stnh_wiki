# Rogue Jem'Hadar

- **Type:** Event
- **ID:** `pirate.8`
- **Listed in:** [Events > pirate](https://www.stnewhorizons.org/ai/events/groups/pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.8](https://www.stnewhorizons.org/events.html?namespace=pirate&selectedEvent=pirate.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `pirate` (faction: generic, category: misc, 27 events)
- **Title:** Rogue Jem'Hadar (text key `pirate.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pirate_system`
- **Picture:** `sth_GFX_evt_jemHadarFighter1` ([image](https://www.stnewhorizons.org/pictures/jemHadarFighter1.webp))
- **Source file:** `pirate_events.txt`

## Description

An entire battalion of Jem'Hadar soldiers have defected and begun open rebellion against the \[Root.GetName\]. Still dependent on Ketracel White, the rebels strike at orbital stations in order to secure new caches of the drug to sustain them.

The genetic lines of the rebellious Jem'Hadar have been isolated and removed from all breeding facilities, whilst the Vorta overseeing the worst affected facilities have been terminated.

## Trigger Conditions

The event can only fire if:

- Is a normal country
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

## Options (1)

1. They must be dealt with.

## Option 1 of 1: They must be dealt with.

Button text key: `pirate.50.a`

## Triggered By (1)

Events that fire this event:

- [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Space Pirates](https://www.stnewhorizons.org/ai/events/pirate.5.md) (`pirate.5`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.1.md) (`pirate.1`)
- depth 1: [Rogue Units](https://www.stnewhorizons.org/ai/events/pirate.6.md) (`pirate.6`)
- depth 1: [The Birth of Space Piracy](https://www.stnewhorizons.org/ai/events/pirate.7.md) (`pirate.7`)
- depth 1: [Rogue Jem'Hadar](https://www.stnewhorizons.org/ai/events/pirate.8.md) (`pirate.8`) <- **this event**

## Flags set by this event

`birth_of_piracy`, `pirate_encountered`, `pirates_spawned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
