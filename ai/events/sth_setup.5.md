# Manually add Majors

- **Type:** Event
- **ID:** `sth_setup.5`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.5](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Manually add Majors (text key `sth_setup.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

These empires will make up your main allies, rivals and competitors during your STNH playthrough. These screens will allow you manually select the empires you wish to add to your galaxy map, depending on the map size you have picked!

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (5)

1. Continue Setup.
2. Add Alpha & Beta Empires.
3. Add Gamma Empires.
4. Add Delta Empires.
5. Return to previous screen.

## Option 1 of 5: Continue Setup.

Button text key: `sth_setup.5.a`

**Tooltip:** *Confirm your current selected empires and move on to the next step.* (key `sth_setup.1.a.tooltip`)

### Effects

- Custom Gui: STH Green Option
- Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

## Option 2 of 5: Add Alpha & Beta Empires.

Button text key: `sth_setup.5.b`

### Effects

- Trigger event [sth_setup.6](https://www.stnewhorizons.org/ai/events/sth_setup.6.md)

### Triggers events

- [Empires of the Alpha and Beta Quadrants](https://www.stnewhorizons.org/ai/events/sth_setup.6.md) (`sth_setup.6`)

## Option 3 of 5: Add Gamma Empires.

Button text key: `sth_setup.5.c`

### Effects

- Trigger event [sth_setup.7](https://www.stnewhorizons.org/ai/events/sth_setup.7.md)

### Triggers events

- [Empires of the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.7.md) (`sth_setup.7`)

## Option 4 of 5: Add Delta Empires.

Button text key: `sth_setup.5.d`

### Effects

- Trigger event [sth_setup.8](https://www.stnewhorizons.org/ai/events/sth_setup.8.md)

### Triggers events

- [Empires of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.8.md) (`sth_setup.8`)

## Option 5 of 5: Return to previous screen.

Button text key: `sth_setup.1.d`

### Requires

The option can only be picked if:

- **Not:** Global flag *"set_any_major_manually"* is set

### Effects

- Trigger event [sth_start.1006](https://www.stnewhorizons.org/ai/events/sth_start.1006.md)

### Triggers events

- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*

## Triggered By (4)

Events that fire this event:

- [Empires of the Alpha and Beta Quadrants](https://www.stnewhorizons.org/ai/events/sth_setup.6.md) (`sth_setup.6`) - via option 1 "Return to previous screen."
- [Empires of the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.7.md) (`sth_setup.7`) - via option 1 "Return to previous screen."
- [Empires of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.8.md) (`sth_setup.8`) - via option 1 "Return to previous screen."
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - via option 9 "Manually add major Empires and Factions."

## Triggers (5)

Events this event fires:

- [Empires of the Alpha and Beta Quadrants](https://www.stnewhorizons.org/ai/events/sth_setup.6.md) (`sth_setup.6`) - from option 2
- [Empires of the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.7.md) (`sth_setup.7`) - from option 3
- [Empires of the Delta Quadrant](https://www.stnewhorizons.org/ai/events/sth_setup.8.md) (`sth_setup.8`) - from option 4
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - from option 1
- [Galaxy Creation - Major Empires](https://www.stnewhorizons.org/ai/events/sth_start.1006.md) (`sth_start.1006`) - from option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [Manually add Majors](https://www.stnewhorizons.org/ai/events/sth_setup.5.md) (`sth_setup.5`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
