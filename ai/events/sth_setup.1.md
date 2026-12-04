# Manually add Minors

- **Type:** Event
- **ID:** `sth_setup.1`
- **Listed in:** [Events > sth_setup](https://www.stnewhorizons.org/ai/events/groups/sth-setup.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.1](https://www.stnewhorizons.org/events.html?namespace=sth_setup&selectedEvent=sth_setup.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_setup` (faction: generic, category: misc, 7 events)
- **Title:** Manually add Minors (text key `sth_setup.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start_setup.txt`

## Description

Ah so you wish to select how you want your galaxy to look manually, well thankfully your friendly Q has given you that option.

You can select from the more famous empires or you can dig deep into your knowledge of Trek history and select from the more obscure species that have cropped up over the years! The choice is yours mon capitaine!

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

## Options (4)

1. Confirm selection and continue.
2. Select from the well known minors.
3. Select from the obscure minors.
4. Return to previous screen.

## Option 1 of 4: Confirm selection and continue.

Button text key: `sth_setup.1.a`

**Tooltip:** *Confirm your current selected empires and move on to the next step.* (key `sth_setup.1.a.tooltip`)

### Effects

- Custom Gui: STH Green Option

## Option 2 of 4: Select from the well known minors.

Button text key: `sth_setup.1.b`

### Effects

- Trigger event [sth_setup.2](https://www.stnewhorizons.org/ai/events/sth_setup.2.md)

### Triggers events

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.2.md) (`sth_setup.2`)

## Option 3 of 4: Select from the obscure minors.

Button text key: `sth_setup.1.c`

### Effects

- Trigger event [sth_setup.3](https://www.stnewhorizons.org/ai/events/sth_setup.3.md)

### Triggers events

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.3.md) (`sth_setup.3`)

## Option 4 of 4: Return to previous screen.

Button text key: `sth_setup.1.d`

### Requires

The option can only be picked if:

- **Not:** Global flag *"set_any_minor_manually"* is set

### Effects

- Trigger event [sth_start.1005](https://www.stnewhorizons.org/ai/events/sth_start.1005.md)

### Triggers events

- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)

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

## Triggered By (3)

Events that fire this event:

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.2.md) (`sth_setup.2`) - via option 1 "Return to previous screen."
- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.3.md) (`sth_setup.3`) - via option 1 "Return to previous screen."
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - via option 9 "Manually add major Empires and Factions."

## Triggers (3)

Events this event fires:

- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.2.md) (`sth_setup.2`) - from option 2
- [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.3.md) (`sth_setup.3`) - from option 3
- [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`) - from option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [Manually add Minors](https://www.stnewhorizons.org/ai/events/sth_setup.1.md) (`sth_setup.1`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
