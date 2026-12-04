# Fleet Under Attack

- **Type:** Event
- **ID:** `STH_gamma.150`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.150](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.150)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Fleet Under Attack (text key `STH_gamma.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle3` ([image](https://www.stnewhorizons.org/pictures/spaceBattle3.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[Root.GetRulerName\] we have had reports that our fleet in the Gamma Quadrant is under attack by a group claiming to be rogue Jem'Hadar rebelling against the Founders and Vorta. It looks like they are suffering from some form of withdrawal. They have opened fire on our ships with a savage aggression.

The fleet is prepared to defend itself or attempt to flee.

## Description variant 2 of 4

Our fleet in the Gamma Quadrant has reported that they are under attack by unidentified assailants, they are deliberately targetting the lead vessel.

Should we order the fleet to stand their ground or escape whilst they can.

## Description variant 3 of 4

Our fleets are under attack whilst on expedition in the Gamma Quadrant, it appears that they have been tracking our ships for a number of weeks waiting for the right moment to strike.

The pirates have us out flanked and out gunned, but lack our officers training and co-ordination.

## Description variant 4 of 4

\[Root.GetRulerName\] our fleets in the Gamma Quadrant are under attack by the Magisterial Cheka Kingdom, slavers from the planet Cheka deep within the Quadrant. It looks like they are eager to add \[Root.GetSpeciesName\] to their ranks of enslaved species.

Crushing their fleets here will do a great deal to ease the slavery rackets terrorizing this sector.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **Randomly choose one of:**
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Attack Option 1
      - `days = 20`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Attack Option 2
      - `days = 20`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Attack Option 3
      - `days = 20`
  - **25:**
    - **Set Timed Ship Flag:**
      - Flag: Gamma Attack Option 4
      - `days = 20`

## Options (2)

1. Stand and Fight.
2. Retreat.

## Option 1 of 2: Stand and Fight.

Button text key: `STH_gamma.150.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **Randomly choose one of:**
  - **75:**
    - **Modifier:**
      - `factor = 5`
      - **The leader:**
        - Is Hero: **yes**
    - **Modifier:**
      - `factor = 2`
      - Has active modifier **Dedicated Named Vessel**
    - **Modifier:**
      - `factor = 2`
      - Ship flag *"legend_ship"* is set
    - Trigger event [STH_gamma.151](https://www.stnewhorizons.org/ai/events/STH_gamma.151.md) after 3 days
  - **25:**
    - **Modifier:**
      - `factor = 2`
      - **The leader:**
        - Is Hero: **no**
    - **Modifier:**
      - `factor = 2`
      - Ship size is **Science Ship**
    - Trigger event [STH_gamma.152](https://www.stnewhorizons.org/ai/events/STH_gamma.152.md) after 3 days

### Triggers events

- [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.151.md) (`STH_gamma.151`)
- [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.152.md) (`STH_gamma.152`)

## Option 2 of 2: Retreat.

Button text key: `STH_gamma.150.b`

### Effects

- **The leader:**
  - -50 Add Experience
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (9)

Events that fire this event:

- [`STH_gamma.101`](https://www.stnewhorizons.org/ai/events/STH_gamma.101.md) - via its own effects (not a specific option)
- [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md) - via its own effects (not a specific option)
- [`STH_gamma.103`](https://www.stnewhorizons.org/ai/events/STH_gamma.103.md) - via its own effects (not a specific option)
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Fleet Victory](https://www.stnewhorizons.org/ai/events/STH_gamma.151.md) (`STH_gamma.151`) - from option 1
- [Fleet Defeated](https://www.stnewhorizons.org/ai/events/STH_gamma.152.md) (`STH_gamma.152`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Fleet Under Attack](https://www.stnewhorizons.org/ai/events/STH_gamma.150.md) (`STH_gamma.150`) <- **this event**

## Flags set by this event

`gamma_attack_option_1`, `gamma_attack_option_2`, `gamma_attack_option_3`, `gamma_attack_option_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
