# Shore Leave

- **Type:** Event
- **ID:** `STH_galactic_features.3051`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3051](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3051)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Shore Leave (text key `STH_galactic_features.3051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_risa` ([image](https://www.stnewhorizons.org/pictures/risa_paradise.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

After a memorable few days relaxing \[holiday_leader.GetName\] and \[holiday_leader.GetHerHim\] crew are feeling relaxed and ready to return to duty with an extra spring in their step.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"holiday_leader"*
- **The owner:**
  - **Abort Special Project:**
    - Type: Shore Leave for a Scientist
  - **Abort Special Project:**
    - Type: Shore Leave for an Admiral
  - **Abort Special Project:**
    - Type: Shore Leave for a General

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_galactic_features.3051.a`

### Effects

- Set Event Locked: **no**
- **The leader:**
  - **Randomly choose one of:**
    - **25:**
      - +150 Add Experience
    - **25:**
      - +50 Add Experience
    - **25:**
      - **Add Timed Trait:**
        - Trait: Well Rested
        - `days = 360`
  - **Randomly choose one of:**
    - **33:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has trait **Substance Abuser**
      - Lose trait: **Substance Abuser**
    - **33:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has trait **Stressed**
      - Lose trait: **Stressed**
    - **33:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has trait **Arrested Development**
      - Lose trait: **Arrested Development**
    - **33:**
      - **Modifier:**
        - `factor = 0`
        - **Not:** Has trait **Post-traumatic Stress**
      - Lose trait: **Post-traumatic Stress**
- **If the following is true:**
  - **The owner:**
    - **Not:** Has Specimen: Fertility Idol
- **Then do:**
  - **Randomly choose one of:**
    - **90:**
    - **10:**
      - **The owner:**
        - **Give Specimen:**
          - Key: Fertility Idol
          - Origin: Shore Leave

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
