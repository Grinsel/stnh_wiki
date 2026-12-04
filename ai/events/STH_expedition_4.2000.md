# Where no man has gone before

- **Type:** Event
- **ID:** `STH_expedition_4.2000`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2000](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Where no man has gone before (text key `STH_expedition.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `starfleettng_room` ([image](https://www.stnewhorizons.org/pictures/starfleettng_room.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The deep space exploration mission is ready to begin, the ship and crew will be unavailable throughout the duration of the three year event. Proceed when ready.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The fleet:**
  - **The leader:**
    - Remember this as target *"expo_leader"*
- **The owner:**
  - Trigger event [STH_expedition.5000](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

## Options (6)

1. Send expedition 1 into deep space.
2. Send expedition 2 to journey to uncharted space.
3. Commission expedition 3 to head to new territories.
4. Cancel the mission.
5. Flagships are not suitable for these missions.
6. End all Expeditions.

## Option 1 of 6: Send expedition 1 into deep space.

Button text key: `STH_expedition.4.a`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Flagship Expedition: To Boldly Go

### Effects

- **The fleet:**
  - Set fleet flag *"sth_expedition_hero_fleet"*
  - Set Event Locked: **yes**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"sth_expedition_hero_Leader_1"*
    - Remember this globally as target *"sth_expedition_hero_Leader_1"*
- Remember this as target *"sth_expedition_hero_ship"*
- Set ship flag *"sth_expedition_hero_ship"*
- **The owner:**
  - **Start Situation:**
    - Type: Flagship Expedition: To Boldly Go
    - **Target:** root.owner

### Flags set

`sth_expedition_hero_fleet`, `sth_expedition_hero_Leader_1`, `sth_expedition_hero_ship`

## Option 2 of 6: Send expedition 2 to journey to uncharted space.

Button text key: `STH_expedition.4.b`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Expedition: To Boldly Go

### Effects

- **The fleet:**
  - Set fleet flag *"sth_expedition_fleet_1"*
  - Set Event Locked: **yes**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"sth_expedition_leader_1"*
    - Remember this globally as target *"sth_expedition_leader_1"*
- Remember this as target *"sth_expedition_ship_1"*
- Set ship flag *"sth_expedition_ship_1"*
- **The owner:**
  - **Start Situation:**
    - Type: Expedition: To Boldly Go
    - **Target:** root.owner

### Flags set

`sth_expedition_fleet_1`, `sth_expedition_leader_1`, `sth_expedition_ship_1`

## Option 3 of 6: Commission expedition 3 to head to new territories.

Button text key: `STH_expedition.4.c`

### Shows if

The option is only shown if:

- **None of the following:**
  - **The owner:**
    - **Any Situation:**
      - Is Situation Type: Expedition: To Boldly Go

### Effects

- **The fleet:**
  - Set fleet flag *"sth_expedition_fleet_3"*
  - Set Event Locked: **yes**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"sth_expedition_leader_3"*
    - Remember this globally as target *"sth_expedition_leader_3"*
- Remember this as target *"sth_expedition_ship_3"*
- Set ship flag *"sth_expedition_ship_3"*
- **The owner:**
  - **Start Situation:**
    - Type: Expedition: To Boldly Go
    - **Target:** root.owner

### Flags set

`sth_expedition_fleet_3`, `sth_expedition_leader_3`, `sth_expedition_ship_3`

## Option 4 of 6: Cancel the mission.

Button text key: `STH_expedition.4.d`

### Effects

- **The owner:**
  - Set country flag *"sth_expedition_hero_reject"* (360 days)

### Flags set

`sth_expedition_hero_reject`

## Option 5 of 6: Flagships are not suitable for these missions.

Button text key: `STH_expedition.4.e`

### Shows if

The option is only shown if:

- Ship flag *"hero_ship"* is set

### Effects

- **The owner:**
  - Trigger event [STH_expedition.2](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) after 5 days

### Triggers events

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)

## Option 6 of 6: End all Expeditions.

Button text key: `STH_expedition.4.f`

**Tooltip:** *All expeditions that are active will return home within the year.* (key `STH_expedition.4.f.tooltip`)

### Effects

- **The owner:**
  - Trigger event [STH_expedition.5001](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) after 360 days

### Triggers events

- [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)

## Triggers (3)

Events this event fires:

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`) - from option 5
- [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md) - from the event's own effects (not a specific option)
- [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`) - from option 6

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md)
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`) <- **this event**
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

## Flags set by this event

`sth_expedition_fleet_1`, `sth_expedition_fleet_3`, `sth_expedition_hero_fleet`, `sth_expedition_hero_Leader_1`, `sth_expedition_hero_reject`, `sth_expedition_hero_ship`, `sth_expedition_leader_1`, `sth_expedition_leader_3`, `sth_expedition_ship_1`, `sth_expedition_ship_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
