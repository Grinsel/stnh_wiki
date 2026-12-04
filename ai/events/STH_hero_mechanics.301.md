# STH_hero_mechanics.301

- **Type:** Event
- **ID:** `STH_hero_mechanics.301`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.301](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **Not:** Country flag *"sth_hero_leader_cooldown"* is set
- **From:**
  - **Any one of:**
    - Leader flag *"benjaminsisko"* is set
    - Leader flag *"kiranerys"* is set
    - Leader flag *"milesobrien"* is set
    - Leader flag *"jadziadax"* is set
    - Leader flag *"jackransom"* is set
    - Leader flag *"carolfreeman"* is set
    - Leader flag *"bradboimler"* is set
    - Leader flag *"beckettmariner"* is set
    - Leader flag *"lt_shaxs"* is set
    - Leader flag *"drtana"* is set
  - Has Total Skill: at least 4

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_hero_leader_cooldown"* (60 days)
- **If the following is true:**
  - **From:**
    - Leader flag *"benjaminsisko"* is set OR Leader flag *"kiranerys"* is set OR Leader flag *"milesobrien"* is set OR Leader flag *"jadziadax"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"eddington"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"eddington_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"eddington_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_eddington_level"* (30 days)
      - Trigger event [STH_hero_mechanics.302](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.302.md) after 30 days (random delay up to 10 days)
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"kassidyyates"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"kassidyyates_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"kassidyyates_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_yates_level"* (30 days)
      - Trigger event [STH_hero_mechanics.303](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.303.md) after 30 days (random delay up to 10 days)
- **If the following is true:**
  - **From:**
    - **Any one of:**
      - Leader flag *"jackransom"* is set
      - Leader flag *"carolfreeman"* is set
      - Leader flag *"bradboimler"* is set
      - Leader flag *"beckettmariner"* is set
      - Leader flag *"lt_shaxs"* is set
      - Leader flag *"drtana"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"jackransom"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"jackransom_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"jackransom_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_ransom_level"* (30 days)
      - Trigger event [STH_hero_mechanics.304](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.304.md) after 3 days
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"lt_shaxs"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"lt_shaxs_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"shax_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_shax_level"* (30 days)
      - Trigger event [STH_hero_mechanics.305](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.305.md) after 3 days
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"drtana"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"drtana_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"drtana_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_tana_level"* (30 days)
      - Trigger event [STH_hero_mechanics.306](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.306.md) after 3 days
    - **25:**
      - **Modifier:**
        - `factor = 0`
        - **For any owned leader where:**
          - Leader flag *"tlyn"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"tlyn_spawned"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"tlyn_spawned_rejected"* is set
      - Set country flag *"sth_hero_leader_tlyn_level"* (30 days)
      - Trigger event [STH_hero_mechanics.307](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.307.md) after 3 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

## Triggers (6)

Events this event fires:

- [Michael Eddington](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.302.md) (`STH_hero_mechanics.302`) - from the event's own effects (not a specific option)
- [Hey, batter, batter, batter, batter, batter](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.303.md) (`STH_hero_mechanics.303`) - from the event's own effects (not a specific option)
- [From now on, I'll make sure to give you special attention](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.304.md) (`STH_hero_mechanics.304`) - from the event's own effects (not a specific option)
- [I've dreamed of this for so long. Eject.](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.305.md) (`STH_hero_mechanics.305`) - from the event's own effects (not a specific option)
- [Congratulations, you look like a scratching post](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.306.md) (`STH_hero_mechanics.306`) - from the event's own effects (not a specific option)
- [Vulcan as a...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.307.md) (`STH_hero_mechanics.307`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mechanics.300`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.300.md)
- depth 1: [Michael Eddington](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.302.md) (`STH_hero_mechanics.302`)
- depth 1: [Hey, batter, batter, batter, batter, batter](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.303.md) (`STH_hero_mechanics.303`)
- depth 1: [From now on, I'll make sure to give you special attention](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.304.md) (`STH_hero_mechanics.304`)
- depth 1: [I've dreamed of this for so long. Eject.](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.305.md) (`STH_hero_mechanics.305`)
- depth 1: [Congratulations, you look like a scratching post](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.306.md) (`STH_hero_mechanics.306`)
- depth 1: [Vulcan as a...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.307.md) (`STH_hero_mechanics.307`)
- depth 2: [`STH_hero_mechanics.301`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.301.md) <- **this event**

## Flags set by this event

`sth_hero_leader_cooldown`, `sth_hero_leader_eddington_level`, `sth_hero_leader_ransom_level`, `sth_hero_leader_shax_level`, `sth_hero_leader_tana_level`, `sth_hero_leader_tlyn_level`, `sth_hero_leader_yates_level`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
