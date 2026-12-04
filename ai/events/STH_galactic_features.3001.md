# Refugee Transports in Danger

- **Type:** Event
- **ID:** `STH_galactic_features.3001`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3001](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Refugee Transports in Danger (text key `STH_galactic_features.3001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_nexus` ([image](https://www.stnewhorizons.org/pictures/nexus_1.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

We have received a distress call from two transport vessels carrying a group of refugees belonging to a species calling themselves the El-Aurians. Should we send a vessel to attempt a rescue?

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Is player-controlled
- Is not an Assimilator
- Is Undine Empire: **no**
- Years passed: at least 143
- **Any Galaxy Planet:**
  - Has Carrier Flag: Elauria OR Planet flag *"elauria"* is set
  - Planet class is **Class Z (Assimilated)**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nexus_generations_country"*
- **Pick a random system:**
  - **Where:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the capital world
    - Is owned by The root scope -> The owner
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this as target *"nexus_spawn_star_1"*

## Options (2)

1. Attempt a rescue.
2. Refuse to rescue.

## Option 1 of 2: Attempt a rescue.

Button text key: `STH_galactic_features.3001.a`

### Effects

- Tiny Plus Fixed Unity Reward: **yes**
- **Enable special project:**
  - Name: Distress call from Transport ships
  - Location: Event Target:Nexus Spawn Star 1

## Option 2 of 2: Refuse to rescue.

Button text key: `STH_galactic_features.3001.b`

### Effects

- Gain Influence -10

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`nexus_generations_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
