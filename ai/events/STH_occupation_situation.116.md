# Peace reached on Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.116`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.116](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.116)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Peace reached on Bajor (text key `STH_occupation_situation.116.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The peace talks with the Bajoran leadership has been successful and in return for a greater standing within our great Union the Bajoran ministers and Vedeks have agreed to give up the location of the various resistance cells located across the planet.

Obtaining the loyalty of the Bajoran leadership is truly a triumph of Cardassian might.

We may now uphold our word and allow Bajor to become a true subject of Cardassia or follow the advice of many of our older Legates and betray the Bajorans and turn them into slaves.

## Options (2)

1. Honour our agreement.
2. Betray the Bajorans.

## Option 1 of 2: Honour our agreement.

Button text key: `STH_occupation_situation.116.a`

**Tooltip:** *Release Bajor from the occupation and allow them to become full subjects of the Union, but lose the benefits of being an occupational force.* (key `STH_occupation_situation.116.a.tooltip`)

### Shows if

The option is only shown if:

- **The owner:**
  - Bajoran Occupation Canon Release Window: **yes**

### Effects

- **The owner:**
  - Sth Bajoran Occupation Release Cleanup: **yes**
  - Remove modifier **"Occupying another world"**
  - Remove country flag *"bajoran_overlords"*
  - **Random Galaxy Planet:**
    - **Where:**
      - **Any one of:**
        - **The planet:**
          - Has Carrier Flag: Planet Bajor
        - **The planet:**
          - Has Carrier Flag: Bajor
    - Remove modifier **"Bajoran Resistance Cells"**
    - Remove modifier **"Heavily Armed Bajoran Resistance Cells"**
    - Remove modifier **"Jammed Subspace Communications"**
    - Remove modifier **"Occupation"**
  - **Pick a random owned planet:**
    - **Where:**
      - **Any one of:**
        - **The planet:**
          - Has Carrier Flag: Planet Cardassia
        - Is the capital world
    - Remove modifier **"Harvesting a world's resources"**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"bajoran_republic"* is set
    - Remove country flag *"bajoran_republic_resistance_movement"*
    - **Set Subject Of:**
      - Who: None
    - **Set Subject Of:**
      - Who: Event Target:Cardassian Union
      - Preset: Vassal
  - **For every country:**
    - **Where:**
      - Has communications with Target "cardassian union"
      - **None of these:**
        - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.117](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.117.md) after 1 days

### Triggers events

- [Bajor and Cardassia unite](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.117.md) (`STH_occupation_situation.117`)

## Option 2 of 2: Betray the Bajorans.

Button text key: `STH_occupation_situation.116.b`

**Tooltip:** *The Bajorans are only good for slaves, now is our chance to make slaves of all Bajorans on the planet.* (key `STH_occupation_situation.116.b.tooltip`)

### Shows if

The option is only shown if:

- **For any country where:**
  - Country flag *"bajoran_republic"* is set
  - Is AI-controlled

### Effects

- **The owner:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Planet Bajor
    - **The owner:**
      - Remove country flag *"bajoran_republic_resistance_movement"*
    - Transfer ownership to: Target "cardassian union"
    - **The star system:**
      - **Starbase:**
        - Transfer ownership to: Target "cardassian union"
    - **Every Owned Pop Group:**
      - **Where:**
        - Species class is **Humanoid**
      - **Set Citizenship Type:**
        - Type: Slaves
        - Cooldown: **yes**
  - **For every country:**
    - **Where:**
      - Has communications with Target "cardassian union"
      - **None of these:**
        - Country flag *"cardassian_union"* is set
    - Trigger event [STH_occupation_situation.118](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.118.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Cardassians enslave the Bajorans](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.118.md) (`STH_occupation_situation.118`)

## Triggers (2)

Events this event fires:

- [Bajor and Cardassia unite](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.117.md) (`STH_occupation_situation.117`) - from option 1
- [Cardassians enslave the Bajorans](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.118.md) (`STH_occupation_situation.118`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Peace reached on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.116.md) (`STH_occupation_situation.116`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Peace reached on Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.116.md) (`STH_occupation_situation.116`) <- **this event**
- depth 1: [Bajor and Cardassia unite](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.117.md) (`STH_occupation_situation.117`)
- depth 1: [Cardassians enslave the Bajorans](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.118.md) (`STH_occupation_situation.118`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
