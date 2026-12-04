# sth_start.10000

- **Type:** Event
- **ID:** `sth_start.10000`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10000](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"game_started"*
- Set global flag *"stnh_combat_speed"*
- Trigger event [sth_start.10001](https://www.stnewhorizons.org/ai/events/sth_start.10001.md) after 1 days
- *Log: "sth_start.10000"*
- **If the following is true:**
  - Galaxy Size: TNG Milky Way Galaxy 1400+ Star Systems 89+ Empires TNG Scenario Galaxy Play in the Galaxy from the 23rd Century: The TNG era galaxy map scenario. Play the STNH experience from the 23rd Century. Dev Note: If you want to play as the Federation, please pick the United Federation of planets (2300) from the empire selection list and not United Earth. OR Galaxy Size: TNG Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires TNG Scenario Star Charts Lore-Rich Static Galaxy Play in the Galaxy from the 23rd Century The New Horizons Lore Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. Dev Note: If you want to play as the Federation, please pick the United Federation of planets (2300) from the empire selection list and not United Earth.
- **Then do:**
  - Set global flag *"STH_galaxy_tng_galaxy_start"*
- Set global flag *"sth_borg_cooldown_on"*

## Triggers (1)

Events this event fires:

- [`sth_start.10001`](https://www.stnewhorizons.org/ai/events/sth_start.10001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_start.10000`](https://www.stnewhorizons.org/ai/events/sth_start.10000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_start.10000`](https://www.stnewhorizons.org/ai/events/sth_start.10000.md) <- **this event**
- depth 1: [`sth_start.10001`](https://www.stnewhorizons.org/ai/events/sth_start.10001.md)

## Flags set by this event

`game_started`, `sth_borg_cooldown_on`, `STH_galaxy_tng_galaxy_start`, `stnh_combat_speed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
