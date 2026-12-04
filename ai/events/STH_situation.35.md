# Planetary Protests

- **Type:** Event
- **ID:** `STH_situation.35`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.35](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.35)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Planetary Protests (text key `STH_situation.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_situation_events.txt`

## Description

Security forces on \[rioting_planet.GetName\] have reported that a wave of protests has begun across the planet's capitol, with citizens unhappy with restrictions put in place on trade within the Gamma Quadrant, by the local Dominion officials. Many are claiming that the Dominion are stopping and seizing shipments bound for \[rioting_planet.GetName\] and are unhappy that Starfleet is not doing more to assist.

## Trigger Conditions

The event can only fire if:

- Has Situation Flag: Situation Dominion War Dispute

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10000`
        - Is Ufp Cardassian Border War Planet: **yes**
    - Remember this as target *"rioting_planet"*
    - **The planet:**
      - Set planet flag *"rioting_planet"* (10 days)

## Options (3)

1. Support the views.
2. Disagree with the views.
3. Attempt to diffuse the situation.

## Option 1 of 3: Support the views.

Button text key: `STH_situation.35.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Rioting Planet
    - Apply modifier **"Valiant Citizens"** for 360 days

## Option 2 of 3: Disagree with the views.

Button text key: `STH_situation.35.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Rioting Planet
    - Apply modifier **"Planetwide Riots"** for 360 days

## Option 3 of 3: Attempt to diffuse the situation.

Button text key: `STH_situation.35.c`

### Effects

- -7 Add Situation Progress
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Rioting Planet
    - +3 Add Planet Devastation
    - Apply modifier **"Valiant Citizens"** for 360 days

## Flags set by this event

`rioting_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
