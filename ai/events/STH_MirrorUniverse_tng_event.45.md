# Victory

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.45`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.45](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Victory (text key `STH_MirrorUniverse_tng_event.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_defiantAttack` ([image](https://www.stnewhorizons.org/pictures/defiantAttack.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

With the Federation fleet in ruins, we can now take the Defiant plans back to Imperial Command and let our scientists and engineers create the new warship for our armada!

Before we complete the destruction of the Federation flagship we are hailed by its commander...

Eddington appears on the screen far more disheveled than before, 'Don't kill me, I can still be of use to you, who do you think provided Mudd with the location and allowed you to bypass Starfleet's security, it was me... let me join you my Federation has betrayed its principles and has nothing left to offer me, but I can offer you a loyal officer!'

**Condition** (this text is used if):

- Country flag *"terran_crossover_defiant"* is set

## Description variant 2 of 3

With the Federation fleet in ruins, we can now take the Deimos plans back to Imperial Command and let our scientists and engineers create the new warship for our armada!

Before we complete the destruction of the Federation flagship we are hailed by its commander...

Eddington appears on the screen far more disheveled than before, 'Don't kill me, I can still be of use to you, who do you think provided Mudd with the location and allowed you to bypass Starfleet's security, it was me... let me join you my Federation has betrayed its principles and has nothing left to offer me, but I can offer you a loyal officer!'

**Condition** (this text is used if):

- Country flag *"terran_crossover_deimos"* is set

## Description variant 3 of 3

With the Federation fleet in ruins, we can now take the Texas plans back to Imperial Command and let our scientists and engineers create the new warship for our armada!

Before we complete the destruction of the Federation flagship we are hailed by its commander...

Eddington appears on the screen far more disheveled than before, 'Don't kill me, I can still be of use to you, who do you think provided Mudd with the location and allowed you to bypass Starfleet's security, it was me... let me join you my Federation has betrayed its principles and has nothing left to offer me, but I can offer you a loyal officer!'

**Condition** (this text is used if):

- Country flag *"terran_crossover_texas"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - Remember this globally as target *"terran_capital_loc"*

## Options (6)

1. Recruit Eddington.
2. Recruit Eddington.
3. Recruit Eddington.
4. Kill Eddington.
5. Kill Eddington.
6. Kill Eddington.

## Option 1 of 6: Recruit Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.a`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_defiant"* is set

### Effects

- **Give Technology:**
  - Tech: Heavy Escort Blueprints
- Trigger event [STH_MirrorUniverse_tng_event.48](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) after 180 days

### Triggers events

- [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`)

## Option 2 of 6: Recruit Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.a`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_deimos"* is set

### Effects

- **Give Technology:**
  - Tech: Future-Tech Overhaul
- Trigger event [STH_MirrorUniverse_tng_event.49](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) after 180 days

### Triggers events

- [The ISS Deimos](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) (`STH_MirrorUniverse_tng_event.49`)

## Option 3 of 6: Recruit Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.a`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_texas"* is set

### Effects

- **Give Technology:**
  - Tech: Texas Class Automation
- Trigger event [STH_MirrorUniverse_tng_event.50](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) after 180 days

### Triggers events

- [The ISS Aledo](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) (`STH_MirrorUniverse_tng_event.50`)

## Option 4 of 6: Kill Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.b`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_defiant"* is set

### Effects

- **Give Technology:**
  - Tech: Heavy Escort Blueprints
- Trigger event [STH_MirrorUniverse_tng_event.48](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) after 180 days
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Michael Eddington
  - Gender: Male
  - +36 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Bloodthirsty
    - Trait: Glory Seeker
  - **Effect:**
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"eddington"*
    - Change Leader Portrait: CharEddington

### Triggers events

- [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`)

### Flags set

`assassination_priority`, `eddington`

## Option 5 of 6: Kill Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.b`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_deimos"* is set

### Effects

- **Give Technology:**
  - Tech: Future-Tech Overhaul
- Trigger event [STH_MirrorUniverse_tng_event.49](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) after 180 days
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Michael Eddington
  - Gender: Male
  - +36 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Bloodthirsty
    - Trait: Glory Seeker
  - **Effect:**
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"eddington"*
    - Change Leader Portrait: CharEddington

### Triggers events

- [The ISS Deimos](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) (`STH_MirrorUniverse_tng_event.49`)

### Flags set

`assassination_priority`, `eddington`

## Option 6 of 6: Kill Eddington.

Button text key: `STH_MirrorUniverse_tng_event.45.b`

### Shows if

The option is only shown if:

- Country flag *"terran_crossover_texas"* is set

### Effects

- **Give Technology:**
  - Tech: Texas Class Automation
- Trigger event [STH_MirrorUniverse_tng_event.50](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) after 180 days
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Michael Eddington
  - Gender: Male
  - +36 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Bloodthirsty
    - Trait: Glory Seeker
  - **Effect:**
    - Set leader flag *"assassination_priority"*
    - Set leader flag *"eddington"*
    - Change Leader Portrait: CharEddington

### Triggers events

- [The ISS Aledo](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) (`STH_MirrorUniverse_tng_event.50`)

### Flags set

`assassination_priority`, `eddington`

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_tng_event.43`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.43.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`) - from option 1, option 4
- [The ISS Deimos](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.49.md) (`STH_MirrorUniverse_tng_event.49`) - from option 2, option 5
- [The ISS Aledo](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.50.md) (`STH_MirrorUniverse_tng_event.50`) - from option 3, option 6

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`)
- depth 2: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- depth 3: [The ISS Defiant](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.48.md) (`STH_MirrorUniverse_tng_event.48`)
- depth 4: [Victory](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.45.md) (`STH_MirrorUniverse_tng_event.45`) <- **this event**

## Flags set by this event

`assassination_priority`, `eddington`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
