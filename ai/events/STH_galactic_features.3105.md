# Smugglers Captured

- **Type:** Event
- **ID:** `STH_galactic_features.3105`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3105](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3105)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Smugglers Captured (text key `STH_galactic_features.3105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_mugato` ([image](https://www.stnewhorizons.org/pictures/mugato.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

\[mugato_ship.GetName\] successfully reports the capture of the smuggler command ship, faced with superior firepower the smugglers quickly surrender.

We now have a couple of options, we can convert the area into a nature reserve, where a conservation team can care and protect the Mugato or we can transport the creatures offworld to a safe location.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"mugato_leader"*
- Remember this as target *"mugato_ship"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Mugato World Planet
  - Remember this as target *"mugato_world_planet"*

## Options (3)

1. Create a nature reserve.
2. Transport offworld.
3. Hunt the beasts for sport.

## Option 1 of 3: Create a nature reserve.

Button text key: `STH_galactic_features.3105.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 200

### Effects

- **The leader:**
  - +200 Add Experience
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

Button text key: `STH_galactic_features.3105.b`

### Effects

- **The leader:**
  - +200 Add Experience
- **The owner:**
  - Gain Unity +50, Influence +150
- **The owner:**
  - **Give Specimen:**
    - Key: Disgarded Mugato Horn

## Option 3 of 3: Hunt the beasts for sport.

Button text key: `STH_galactic_features.3105.c`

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

## Triggered By (1)

Events that fire this event:

- [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`) - via option 1 "Tractor beam, lowest tractor factor!"

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Smuggler Ring Found](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3104.md) (`STH_galactic_features.3104`)
- depth 1: [Smugglers Captured](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3105.md) (`STH_galactic_features.3105`) <- **this event**
- depth 1: [Reinforcements arrive for the Smugglers](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3106.md) (`STH_galactic_features.3106`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
