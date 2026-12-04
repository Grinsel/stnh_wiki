# sth_species.55

- **Type:** Event
- **ID:** `sth_species.55`
- **Listed in:** [Events > sth_species](https://www.stnewhorizons.org/ai/events/groups/sth-species.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.55](https://www.stnewhorizons.org/events.html?namespace=sth_species&selectedEvent=sth_species.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_species` (faction: generic, category: misc, 15 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_species_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"sth_species_55_batch_lock"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_species_55_batch_lock"* (30 days)
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Born of Fluidic Space**
  - Set species flag *"fluidic_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Species class is **Gene-Engineered**
  - Set species flag *"clone_species"*
  - Set species flag *"sterile_species"*
  - Set species flag *"telepathic_species"*
  - Set species flag *"skilled_administrator"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Ketracel-White Addiction**
  - Set species flag *"clone_species"*
  - Set species flag *"sterile_species"*
  - Set species flag *"ketracel_white_addiction"*
  - Set species flag *"strong_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Charismatic**
  - Set species flag *"charismatic_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Telepaths**
  - Set species flag *"charismatic_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Weak**
  - Set species flag *"weak_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Feline**
  - Set species flag *"feline_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Strong**
  - Set species flag *"strong_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Reptilian**
  - Set species flag *"reptilian_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Slow Breeders**
  - Set species flag *"slow_breeders"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Natural Pheromones**
  - Set species flag *"natural_pheromones"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Intelligent**
  - Set species flag *"intelligent_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Communal**
  - Set species flag *"communal_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Thrifty**
  - Set species flag *"thrifty_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Psionic Masters**
  - Set species flag *"psionic_master_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Machine**
  - Set species flag *"psionic_marobotic_speciesster_species"*
- **Every Galaxy Species:**
  - **Where:**
    - Has trait **Assimilated**
  - Set species flag *"assimilated_species"*

## Flags set by this event

`assimilated_species`, `charismatic_species`, `clone_species`, `communal_species`, `feline_species`, `fluidic_species`, `intelligent_species`, `ketracel_white_addiction`, `natural_pheromones`, `psionic_marobotic_speciesster_species`, `psionic_master_species`, `reptilian_species`, `skilled_administrator`, `slow_breeders`, `sterile_species`, `sth_species_55_batch_lock`, `strong_species`, `telepathic_species`, `thrifty_species`, `weak_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
