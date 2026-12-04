# Distress Call from Observatory

- **Type:** Event
- **ID:** `STH_galactic_features.3047`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3047](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3047)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Distress Call from Observatory (text key `STH_galactic_features.3047.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_amargosa_observatory` ([image](https://www.stnewhorizons.org/pictures/amargosa_observatory.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

We are receiving a distress call from one of our Stellar Observatories which hosts a group of talented scientists working on stellar observations. It appears they are under attack from unknown forces. We should send them aid as soon as possible.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 219
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 69
- Country flag *"united_federation_of_planets"* is set
- Country flag *"sth_generations_event_p2"* is set
- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - **The star system:**
        - Star flag *"amargosa_system"* is set
    - **Modifier:**
      - `factor = 1000`
      - **The star system:**
        - **Any System Planet:**
          - Has Carrier Flag: Amargosa System Planet
  - Set ship flag *"amargosa_observatory"*
  - Remember this globally as target *"amargosa_observatory"*
  - **The star system:**
    - Set star flag *"amargosa_destination"*
- **If the following is true:**
  - Is Tng Era: **yes**
- **Then do:**
  - **Create a new leader:**
    - Class: Legendary Leader
    - Species: Event Target:HumanSpecies
    - Name: James T Kirk
    - Gender: Male
    - +65 Set Age
    - +4 Skill
    - Randomize Traits: **no**
    - Background Ethic: Egalitarian
    - Custom Description: Born in Iowa, Earth to George and Winona Kirk, it didn't take long for James 'Jim' Kirk to take to space and make his mark, boldly going where no man had gone before.
    - Custom Catch Phrase: To boldly go where no man has gone before.
    - Background Planet: Event Target:EarthPlanet
    - **Traits:**
      - Trait: Legendary Admiral
      - Trait: Wizkid
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"jamesKirk"*
      - Set leader flag *"sthero"*
      - Set leader flag *"nexus_leader"*
      - Change Leader Portrait: James T Kirk (Old)
      - Change Background Job: Starfleet Recruit
      - **Change Leader Birthday:**
        - BIRTHDAY: 2233
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"nexus_leader"* is set
    - Remember this globally as target *"leader_stuck_in_nexus"*
    - Exile leader as: leader_stuck_in_nexus

## Options (2)

1. Attempt a rescue.
2. Study the Nexus and leave the ships.

## Option 1 of 2: Attempt a rescue.

Button text key: `STH_galactic_features.3015.a`

### Effects

- **Enable special project:**
  - Name: Distress call from Stellar Research Station
  - Location: Event Target:Amargosa Observatory

## Option 2 of 2: Study the Nexus and leave the ships.

Button text key: `STH_galactic_features.3015.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_galactic_features.3017](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) after 30 days

### Triggers events

- [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Distress Call from Observatory](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3047.md) (`STH_galactic_features.3047`) <- **this event**
- depth 1: [Star Explodes Unexpectedly](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3017.md) (`STH_galactic_features.3017`)
- depth 2: [Another Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3018.md) (`STH_galactic_features.3018`)

## Flags set by this event

`amargosa_destination`, `amargosa_observatory`, `fixPortrait`, `jamesKirk`, `nexus_leader`, `sthero`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
