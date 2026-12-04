# Envoys to the Cradle

- **Type:** Event
- **ID:** `sth_voth_distant_origin.320`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.320](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.320)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** Envoys to the Cradle (text key `sth_voth_distant_origin.320.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

With the archives open and the Institute established, a new debate rises among the elders. Should the Voth formally approach the current keepers of the cradle world, or should the truth be studied at a careful distance until our own understanding is stronger?

## Trigger Conditions

The event can only fire if:

- Voth Distant Origin Can Request Distant Origin Accord: **yes**

## Options (3)

1. Request a formal scientific exchange.
2. Observe from a distance.
3. The truth belongs first to the Voth.

## Option 1 of 3: Request a formal scientific exchange.

Button text key: `sth_voth_distant_origin.320.a`

### Shows if

The option is only shown if:

- Target "sth voth distant origin earth owner" exists
- **Not:** Is the same as Target "sth voth distant origin earth owner"

### Effects

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - Set country flag *"sth_voth_requested_distant_origin_accord"*
  - Gain Society Research +200, Unity +100
  - **If the following is true:**
    - Target "sth voth distant origin earth owner" exists
    - **Not:** Is the same as Target "sth voth distant origin earth owner"
  - **Then do:**
    - **Target "sth voth distant origin earth owner":**
      - Trigger event [sth_voth_distant_origin.321](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) after 14 days

### Triggers events

- [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)

### Flags set

`sth_voth_requested_distant_origin_accord`

## Option 2 of 3: Observe from a distance.

Button text key: `sth_voth_distant_origin.320.b`

### Effects

- Set country flag *"sth_voth_observes_earth_from_distance"*
- Gain Society Research +150, Physics Research +100, Unity +50

### Flags set

`sth_voth_observes_earth_from_distance`

## Option 3 of 3: The truth belongs first to the Voth.

Button text key: `sth_voth_distant_origin.320.c`

### Effects

- Set country flag *"sth_voth_remembrance_isolationist"*
- Gain Unity +200

### Flags set

`sth_voth_remembrance_isolationist`

## Triggered By (1)

Events that fire this event:

- [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`) <- **this event**
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

## Flags set by this event

`sth_voth_observes_earth_from_distance`, `sth_voth_remembrance_isolationist`, `sth_voth_requested_distant_origin_accord`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
