# From Minor to Major

- **Type:** Event
- **ID:** `sth_pulse.570`
- **Listed in:** [Events > sth_pulse](https://www.stnewhorizons.org/ai/events/groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.570](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.570)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** From Minor to Major (text key `sth_pulse.570.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_pulse_events.txt`

## Description

Here in the Q Continuum we see and hear all things... and we notice that you have switched to playing a pathetic minor country. Now I am sure there is a method to your madness, but would you like me to remove the minor race lockdown so that you can attempt to make something of this Empire?

Remember this is a one-time deal and once the cat is out of the bag... it won't go back in, it has claws after all.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is Minor Country: **yes**
- **Not:** Country flag *"go_away_q"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_message"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (2)

1. Yes please, mighty Q.
2. No thanks Q.

## Option 1 of 2: Yes please, mighty Q.

Button text key: `sth_pulse.570.a`

### Effects

- Force Remove Civic: Domestic Focus
- Remove country flag *"sth_minor_country"*
- Set country flag *"sth_medium_country"*

### Flags set

`sth_medium_country`

## Option 2 of 2: No thanks Q.

Button text key: `sth_pulse.570.b`

### Effects

- Set country flag *"go_away_q"*

### Flags set

`go_away_q`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_message"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_message"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`fixPortrait`, `go_away_q`, `q_message`, `sth_medium_country`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
