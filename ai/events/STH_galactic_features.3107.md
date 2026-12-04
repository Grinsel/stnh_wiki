# Smugglers Defeated

- **Type:** Event
- **ID:** `STH_galactic_features.3107`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3107](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3107)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Smugglers Defeated (text key `STH_galactic_features.3107.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Following an intense battle our forces were successfully able to defeat the smugglers and recover the stolen Mugato.

We now have a couple of options, we can convert the area into a nature reserve, where a conservation team can care and protect them or we can transport them offworld to a safe location.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **From:**
  - Country flag *"mugato_smugglers"* is set
- **FromFromFrom:**
  - Fleet flag *"mugato_smuggler_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"mugato_smugglers"* is set
  - Destroy country: yes

## Options (3)

1. Create a nature reserve.
2. Transport offworld.
3. Hunt the beasts for sport.

## Option 1 of 3: Create a nature reserve.

Button text key: `STH_galactic_features.3107.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 200

### Effects

- **The owner:**
  - Medium Fixed Energy Cost: **yes**
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Mugato World Planet
    - Add deposit: **Mugato World**
- **The owner:**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn

## Option 2 of 3: Transport offworld.

Button text key: `STH_galactic_features.3107.b`

### Effects

- **The owner:**
  - Gain Unity +50, Influence +150

## Option 3 of 3: Hunt the beasts for sport.

Button text key: `STH_galactic_features.3107.c`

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
  - +200 Add Experience
- **The owner:**
  - Gain Unity +150, Influence +600, Food +1000
- **The owner:**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
