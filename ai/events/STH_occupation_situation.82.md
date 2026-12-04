# Subspace Interferences

- **Type:** Event
- **ID:** `STH_occupation_situation.82`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.82](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.82)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Subspace Interferences (text key `STH_occupation_situation.82.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Upon arrival at \[bajoran_starbase.GetName\] the troop transport barely manages to evade the huge pylons and structural debris floating around Bajor's sun. Glowing bright from the massive explosion, they indicate the complete loss of the station.

After relaying the disturbing news to central command on Cardassia Prime, a construction ship has been dispatched for immediate reconstruction of \[bajoran_starbase.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - Remember this as target *"bajoran_planet_location"*
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Espionage Sabotage Starbase Module: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - Espionage Sabotage Starbase Module: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **The star system:**
    - **If the following is true:**
      - starbase exists
    - **Then do:**
      - **Starbase:**
        - **The fleet:**
          - Destroy Fleet: This

## Options (4)

1. Let the resistance be.
2. We must crush the resistance.
3. Every Bajoran must suffer for this.
4. Open peace talks with the ministers.

## Option 1 of 4: Let the resistance be.

Button text key: `STH_occupation_situation.82.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Remember this as target *"starbase_ds9"*
  - **The owner:**
    - **Every Owned Ship:**
      - **Where:**
        - The fleet exists
        - **The fleet:**
          - Is the same as Target "starbase ds9"
      - Rename to **"Terok Nor"**
  - ***Behind the scenes:***
    - Remove modifier **"Jammed Subspace Communications"**
    - Apply modifier **"Heavily Armed Bajoran Resistance Cells"** for -1 days
    - **Pick a random country:**
      - **Where:**
        - Country flag *"cardassian_union"* is set
      - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 360 days (random delay up to 90 days)
      - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 700 days (random delay up to 90 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 30`

### Triggers events

- [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)

## Option 2 of 4: We must crush the resistance.

Button text key: `STH_occupation_situation.82.b`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Remember this as target *"starbase_ds9"*
  - **The owner:**
    - **Every Owned Ship:**
      - **Where:**
        - The fleet exists
        - **The fleet:**
          - Is the same as Target "starbase ds9"
      - Rename to **"Terok Nor"**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - ***Behind the scenes:***
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Jammed Subspace Communications"**
    - Apply modifier **"Bajoran Resistance Cells"** for 1500 days
    - **Pick a random country:**
      - **Where:**
        - Country flag *"cardassian_union"* is set
        - Country flag *"bajoran_overlords"* is set
      - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 360 days (random delay up to 90 days)
      - Trigger event [STH_occupation_situation.87](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) after 700 days (random delay up to 90 days)
      - **Randomly choose one of:**
        - **95:**
        - **5:**
          - Trigger event [STH_occupation_situation.130](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) after 360 days (random delay up to 100 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x100)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md)
- [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)

## Option 3 of 4: Every Bajoran must suffer for this.

Button text key: `STH_occupation_situation.82.c`

### Requires

The option can only be picked if:

- **The owner:**
  - Has **Fanatic Xenophobe** ethic OR Has **Fanatic Militarist** ethic OR Has **Fanatic Authoritarian** ethic OR Has **Authoritarian** ethic

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - **The star system:**
    - **Every Fleet In System:**
      - **Where:**
        - **For any owned ship where:**
          - Ship class is **Starbase**
      - Remember this as target *"starbase_ds9"*
  - **The owner:**
    - **Every Owned Ship:**
      - **Where:**
        - The fleet exists
        - **The fleet:**
          - Is the same as Target "starbase ds9"
      - Rename to **"Terok Nor"**
  - **Every Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - ***Behind the scenes:***
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Jammed Subspace Communications"**
  - **The owner:**
    - Large Fixed Influence Reward: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Open peace talks with the ministers.

Button text key: `STH_occupation_situation.82.d`

### Requires

The option can only be picked if:

- Has Influence: Amount: at least 350
- Has Energy Credits: Amount: at least 4500

### Effects

- **The owner:**
  - Gain Influence -350, Energy Credits -4500
- **Enable special project:**
  - Name: The Bajoran Problem
  - Location: Event Target:Bajoran Planet Location

## Triggered By (2)

Events that fire this event:

- [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.80.md) (`STH_occupation_situation.80`) - via option 2 "This is not worthy of attention."
- [Bajoran Resistance](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.81.md) (`STH_occupation_situation.81`) - via option 1 "Investigate the station."

## Triggers (2)

Events this event fires:

- [`STH_occupation_situation.87`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.87.md) - from option 1, option 2
- [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`) - from option 2

## Event Chain

Part of a chain of 29 events linked by triggering. Chain start: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Peace conference sabotaged](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.115.md) (`STH_occupation_situation.115`)
- depth 1: [Bajoran population pacified](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.130.md) (`STH_occupation_situation.130`)
- depth 2: [Subspace Interferences](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.82.md) (`STH_occupation_situation.82`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
