# The Trouble with Tribbles

- **Type:** Event
- **ID:** `STH_tribbles.4`
- **Listed in:** [Events > STH_tribbles](https://www.stnewhorizons.org/ai/events/groups/sth-tribbles.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.4](https://www.stnewhorizons.org/events.html?namespace=STH_tribbles&selectedEvent=STH_tribbles.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tribbles` (faction: generic, category: anomaly, 17 events)
- **Title:** The Trouble with Tribbles (text key `STH_tribbles.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_tribbleExperiment2` ([image](https://www.stnewhorizons.org/pictures/tribbleExperiment2.webp))
- **Source file:** `STH_anomaly_TroubleWithTribbles.txt`

## Description

\[Root.GetLeaderTitle\]! The Tribbles fought back, no matter how many of the beasts we removed there were always more. Our teams were unable to remove the Tribble population from the planet and what is worse they continue to breed and their numbers are now truly out of control! We now have limited options, we can attempt to cordon off the area and starve them out or take more drastic measures.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Invasion
  - **The planet:**
    - Set planet flag *"tribble_invasion_2"* (60 days)
  - **Randomly choose one of:**
    - **50:**
    - **50:**
      - **The planet:**
        - **Carrier Event:**
          - Id: STH Tribbles.6
          - `days = 40`
          - +10

## Options (3)

1. Attempt to starve them out.
2. Bomb them from orbit.
3. Send in the troops.

## Option 1 of 3: Attempt to starve them out.

Button text key: `STH_tribbles.4.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Invasion
  - Remove modifier **"Wild Tribbles Detected"**
  - **The planet:**
    - Set planet flag *"tribble_invasion_2"* (60 days)
  - Remember this as target *"tribble_invasion_planet_2"*

### Flags set

`tribble_invasion_2`

## Option 2 of 3: Bomb them from orbit.

Button text key: `STH_tribbles.4.b`

### Requires

The option can only be picked if:

- **Any one of:**
  - Country flag *"klingon_empire"* is set
  - Has **Militarist** ethic
  - Has **Fanatic Militarist** ethic
  - Has **Xenophobe** ethic
  - Has **Genocidal** ethic
  - Has **Fanatic Genocidal** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Tribble Invasion
  - Remove modifier **"Wild Tribbles Detected"**
  - **The planet:**
    - Remove planet flag *"tribble_invasion"*
  - +3 Add Planet Devastation

## Option 3 of 3: Send in the troops.

Button text key: `STH_tribbles.4.c`

### Requires

The option can only be picked if:

- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Genocidal** ethic
  - Has **Fanatic Genocidal** ethic
  - Has **Fanatic Xenophobe** ethic
- Has Energy Credits: Amount: at least 250
- Has Influence: Amount: at least 25

### Effects

- Gain Influence -25, Energy Credits -250
- **Enable special project:**
  - Name: Send in the Army
  - Location: Event Target:Tribble Invasion Planet 2

## Flags set by this event

`tribble_invasion_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
