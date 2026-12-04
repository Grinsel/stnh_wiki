# The final straw

- **Type:** Event
- **ID:** `STH_galactic_war.26`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.26](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** The final straw (text key `STH_galactic_war.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ufp_card_war_setlik` ([image](https://www.stnewhorizons.org/pictures/setlik_3.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

\[Root.GetRulerName\], our latest reports in from Obsidian Order agents strongly show that the Federation has built a new military defence post on \[bw_massacre_planet.GetName\], this can only be for a singular purpose, as a staging ground for an attack against our border. Our miltary commanders have prepared a plan off attack against this world and we should strike whilst they are unprepared for an attack.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"border_conflict_attacker"*
- Set global flag *"situation_cu_ufp_setlik3"*
- **Random Galaxy Planet:**
  - **Where:**
    - Is owned by Target "united federation of planets"
    - Is Ufp Cardassian Border War Planet: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 1000`
      - **The planet:**
        - Has Carrier Flag: Setlik
  - **The planet:**
    - Set Carrier Flag: Bw Massacre Planet
  - Remember this globally as target *"bw_massacre_planet"*

## Options (2)

1. For the glory of Cardassia.
2. We were too hasty in seeking conflict.

## Option 1 of 2: For the glory of Cardassia.

Button text key: `STH_galactic_war.26.a`

### Effects

- *Log: "STH_galactic_war.26 - stary of war"*
- **Add Casus Belli:**
  - Type: Cb Border Conflict Attacker
  - Who: Event Target:United Federation Of Planets
  - `days = 360`
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.27](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)

## Option 2 of 2: We were too hasty in seeking conflict.

Button text key: `STH_galactic_war.26.b`

### Effects

- *Log: "STH_galactic_war.26 - end of chain"*

## Triggers (1)

Events this event fires:

- [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`) - from option 1

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`) <- **this event**
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`)
- depth 2: [UFP cedes worlds to Cardassia](https://www.stnewhorizons.org/ai/events/STH_galactic_war.29.md) (`STH_galactic_war.29`)
- depth 2: [Massacre on \[bw_massacre_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md) (`STH_galactic_war.31`)
- depth 2: [Time to set up a demilitarized zone](https://www.stnewhorizons.org/ai/events/STH_galactic_war.40.md) (`STH_galactic_war.40`)
- depth 3: [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.42.md) (`STH_galactic_war.42`)
- depth 3: [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.43.md) (`STH_galactic_war.43`)
- depth 3: [Proposed DMZ](https://www.stnewhorizons.org/ai/events/STH_galactic_war.44.md) (`STH_galactic_war.44`)
- depth 4: [DMZ Created](https://www.stnewhorizons.org/ai/events/STH_galactic_war.135.md) (`STH_galactic_war.135`)
- depth 4: [\[Root.GetName\] - \[From.GetName\] Neutral Zone Rejected](https://www.stnewhorizons.org/ai/events/STH_galactic_war.46.md) (`STH_galactic_war.46`)
- depth 4: [`STH_galactic_war.47`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.47.md)
- depth 4: [`STH_galactic_war.48`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.48.md)
- depth 4: [`STH_galactic_war.49`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.49.md)
- depth 5: [Demilitarised Zone Created](https://www.stnewhorizons.org/ai/events/STH_galactic_war.35.md) (`STH_galactic_war.35`)
- depth 3: [`STH_galactic_war.32`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.32.md)

## Flags set by this event

`border_conflict_attacker`, `situation_cu_ufp_setlik3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
