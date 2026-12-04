# Army successfully Capture Mugato

- **Type:** Event
- **ID:** `STH_galactic_features.3108`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3108](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3108)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Army successfully Capture Mugato (text key `STH_galactic_features.3108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Our army under the careful leadership of \[army_mugato_leader.GetName\] manage to succeed where our previous efforts failed and our teams have managed to round up the wild Mugato.

We now have a couple of options, we can convert the area into a nature reserve, where a conservation team can care and protect them or we can transport them offworld to a safe location.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"army_mugato_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*

## Options (3)

1. Create a nature reserve.
2. Transport offworld.
3. Hunt the beasts for sport.

## Option 1 of 3: Create a nature reserve.

Button text key: `STH_galactic_features.3108.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 100

### Effects

- **The leader:**
  - +1000 Add Experience
- **The owner:**
  - Small Fixed Energy Cost: **yes**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Mugato World Planet
    - Add deposit: **Mugato World**

## Option 2 of 3: Transport offworld.

Button text key: `STH_galactic_features.3108.b`

### Effects

- **The leader:**
  - +1000 Add Experience
- **The owner:**
  - Gain Unity +50, Influence +150
- **The owner:**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn

## Option 3 of 3: Hunt the beasts for sport.

Button text key: `STH_galactic_features.3108.c`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any one of:**
    - Country flag *"hirogen_hunters"* is set
    - Country flag *"klingon_empire"* is set
    - Country flag *"hazari_tuatara"* is set
    - Country flag *"orion_free_states"* is set
    - Country flag *"oschean_hunters"* is set
    - Has **Egalitarian** ethic
    - Has **Fanatic Egalitarian** ethic
    - Has valid civic: **Bounty Hunters**

### Effects

- **The leader:**
  - +1000 Add Experience
- **The owner:**
  - Gain Unity +150, Influence +600, Food +1000
- **The owner:**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
