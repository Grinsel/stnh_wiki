# Gravitational Anomaly

- **Type:** Event
- **ID:** `STH_minor_anomaly.202`
- **Listed in:** [Events > STH_minor_anomaly](https://www.stnewhorizons.org/ai/events/groups/sth-minor-anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.202](https://www.stnewhorizons.org/events.html?namespace=STH_minor_anomaly&selectedEvent=STH_minor_anomaly.202)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_minor_anomaly` (faction: generic, category: anomaly, 43 events)
- **Title:** Gravitational Anomaly (text key `STH_minor_anomaly.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_doomsday_remnant` ([image](https://www.stnewhorizons.org/pictures/doomsdayRemnant.webp))
- **Source file:** `STH_anomaly_minor_events.txt`

## Description

Surface readings from \[From.GetName\] revealed the asteroid to be in a near constant state of graviton flux. Tracking the anomaly to its source led the \[Root.GetFleetName\]'s away team into a crevasse deep below the surface.

There at the source of the anomaly, they found something amazing. Small clusters of promethean quartz crystals glowing faintly, casting an eerie glimmer through the chasm as if lit by candles.

Scans of the crystals did not reveal a connection to the graviton flux, and they possessed the exceptional high molecular density and refraction index expected of promethean quartz.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] recommends they be sent to a research lab on \[alien_eggs_planet.GetName\] for further study, though considering their exceptional beauty they might not be out of place in a museum.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this globally as target *"spaceborn_alien_nest"*
  - **The star system:**
    - Remember this globally as target *"spaceborn_alien_nest_system"*
- **The owner:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is a colony
    - **The planet:**
      - Set Carrier Flag: Spaceborn Alien Egg Research
    - Remember this globally as target *"alien_eggs_planet"*
    - **The owner:**
      - Set country flag *"spaceborn_alien_egg_events"*
- **The leader:**
  - +200 Add Experience

## Options (3)

1. Sell the crystals.
2. Study the crystals.
3. Place the crystals in a museum.

## Option 1 of 3: Sell the crystals.

Button text key: `STH_minor_anomaly.202.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has authority type **Corporate**

### Shows if

The option is only shown if:

- **The owner:**
  - Has authority type **Corporate**

### Effects

- **The owner:**
  - Huge Fixed Latinum Reward: **yes**

## Option 2 of 3: Study the crystals.

Button text key: `STH_minor_anomaly.202.b`

### Effects

- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research
  - ***Behind the scenes:***
    - **Target "alien eggs planet":**
      - ***Behind the scenes:***
        - **Carrier Event:**
          - Id: STH Minor Anomaly.203
          - `days = 365`
          - +45
          - **Scopes:**
            - From: Root.From

## Option 3 of 3: Place the crystals in a museum.

Button text key: `STH_minor_anomaly.202.c`

### Effects

- **The owner:**
  - Massive Fixed Unity Reward: **yes**
  - **Target "alien eggs planet":**
    - ***Behind the scenes:***
      - **Carrier Event:**
        - Id: STH Minor Anomaly.203
        - `days = 365`
        - +45
        - **Scopes:**
          - From: Root.From

## Flags set by this event

`spaceborn_alien_egg_events`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
