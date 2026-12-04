# Rescue Attempt Succeeded

- **Type:** Event
- **ID:** `STH_borg_operation.1156`
- **Listed in:** [Events > STH_borg_operation](https://www.stnewhorizons.org/ai/events/groups/sth-borg-operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1156](https://www.stnewhorizons.org/events.html?namespace=STH_borg_operation&selectedEvent=STH_borg_operation.1156)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_operation` (faction: borg, category: misc, 13 events)
- **Title:** Rescue Attempt Succeeded (text key `STH_borg_operation.1156.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion` ([image](https://www.stnewhorizons.org/pictures/borg_explosion.webp))
- **Source file:** `STH_borg_operation_events.txt`

## Description

Thanks to the quick response by our forces, we have successfully driven back the \[From.GetSpecies\] threat! Our colony is safe, though it will take some time for the damage to be repaired. Nevertheless, we should be grateful for our hard-won victory. We can probably expect more attacks like this in the future.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is an Assimilator empire
- **The source (3rd level):**
  - Fleet flag *"borg_colony_harvest_fleet"* is set
  - *@root = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set country flag *"colony_scoop_interrupted"* (30 days)
  - **Pick a random spy network:**
    - **Where:**
      - **Target:**
        - Is the same as The root scope
    - **The leader:**
      - **Kill leader:**
        - Show Notification: **yes**

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Legendary Fixed Unity Reward: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Flags set by this event

`colony_scoop_interrupted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
