# Gomtuu Defeated

- **Type:** Event
- **ID:** `STH_gomtuu.16`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.16](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Gomtuu Defeated (text key `STH_gomtuu.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

\[Root.GetName\], we have successfully defeated Tin Man in battle and the creature appears to be dead, our scans indicate that there is an abundance of technology and information within its memory banks, which our scientists would love to get hold of. Alternatively we could board the ship and attempt to salvage it adding it to our fleet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_attack_player_injured_defeated"*

## Options (3)

1. Take the Telepathic technology.
2. Take the research.
3. Dissect and take what we can.

## Option 1 of 3: Take the Telepathic technology.

Button text key: `STH_gomtuu.16.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Not:** Has researched **Gagarin Genetic Enhancements**
  - Empire Cant Have Psionics: **no**

### Effects

- **Give Technology:**
  - Tech: Gagarin Genetic Enhancements
- Set country flag *"sth_gomtuu_complete"*

### Flags set

`sth_gomtuu_complete`

## Option 2 of 3: Take the research.

Button text key: `STH_gomtuu.16.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Has researched **Gagarin Genetic Enhancements**

### Effects

- **The owner:**
  - **Large Scaling Research Reward:**
    - Research Type: Engineering Research
- Set country flag *"sth_gomtuu_complete"*

### Flags set

`sth_gomtuu_complete`

## Option 3 of 3: Dissect and take what we can.

Button text key: `STH_gomtuu.16.c`

### Effects

- Small Economy Bundle: **yes**
- **Medium Scaling Research Reward:**
  - Research Type: Engineering Research
- Add Relic: Gomtuu
- Set country flag *"sth_gomtuu_complete"*

### Flags set

`sth_gomtuu_complete`

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.15`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.15.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_gomtuu.15`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.15.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.15`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.15.md)
- depth 1: [Gomtuu Defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.16.md) (`STH_gomtuu.16`) <- **this event**

## Flags set by this event

`sth_gomtuu_attack_player_injured_defeated`, `sth_gomtuu_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
