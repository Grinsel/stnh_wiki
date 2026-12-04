# Discontent on \[rioting_planet.GetName\]

- **Type:** Event
- **ID:** `STH_situation.13`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.13](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.13)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** Discontent on \[rioting_planet.GetName\] (text key `STH_situation.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_situation_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Reports are coming in from \[rioting_planet.GetName\], with citizens taking to the streets protesting against our perceived lack of action against the increasing threat from the Cardassian Union.

Many of the protestors feel that we should be taking a tougher stance on them to ensure that our borders remain secure.

## Description variant 2 of 2

Our citizens on \[rioting_planet.GetName\] have taken to the streets rioting against our 'lenient' stance towards Starfleet. Chants of anger toward Federation pops are growing in number and are starting to be mixed with chants against our own military also heard amongst the voices.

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

1. Support the Riots.
2. Condem the Riots.
3. Attempt to diffuse.

## Option 1 of 3: Support the Riots.

Button text key: `STH_situation.13.a`

### Effects

- +5 Add Situation Progress
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Rioting Planet
    - Apply modifier **"Valiant Citizens"** for 360 days

## Option 2 of 3: Condem the Riots.

Button text key: `STH_situation.13.b`

### Effects

- -5 Add Situation Progress
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Rioting Planet
    - Apply modifier **"Planetwide Riots"** for 360 days

## Option 3 of 3: Attempt to diffuse.

Button text key: `STH_situation.13.c`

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
