# The Reman Question

- **Type:** Event
- **ID:** `STH_nemesis.20`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.20](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** The Reman Question (text key `STH_nemesis.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `romulan_room` ([image](https://www.stnewhorizons.org/pictures/romulan_room.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

My \[Root.GetRulerTitle\], please let me introduce yourself, I am Senator Tal'Aura and I approach you now to ask for an audience to finally put the question on the Reman situation to an end once and for all. The discontent amongst the Reman population on Remus continues to grow whilst the output from the Dilithium mines continues to shrink. I have the backing of a number of high ranking Senators who now wish for this concern to be removed for good.

We await your presence on the homeworld to conclude this discussion.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"reman_uprising_free"* is set
- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 224
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: at least 70
- Country flag *"romulan_star_empire"* is set
- **Any Owned Pop Group:**
  - Species class is **Humanoid**
  - **Has Citizenship Type:**
    - Type: Slaves
- **For any owned planet where:**
  - Has Carrier Flag: Planet Remus
- **For any owned planet where:**
  - Has Carrier Flag: Planet Romulus

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:RomulanSpecies
    - Name: Tal'Aura
    - Gender: Female
    - +40 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Tal Shiar Operative
      - Trait: Stubborn Negotiator
      - Trait: Diplomat
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"talaura"*
      - Rom Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this as target *"tal_aura_leader"*

## Options (4)

1. What is the meaning of this intrusion.
2. What do those wretched creatures want?
3. Prepare the Senate for the \[Root.GetRulerTitle\]'s arrival.
4. Enough is enough, the Reman's must die.

## Option 1 of 4: What is the meaning of this intrusion.

Button text key: `STH_nemesis.20.a`

### Effects

- **Response text:** The question of the Reman's welfare on Remus can no longer be ignored, I represent a number of high ranking Romulan officials who are now demanding a resolution and your presence in the Senate to debate a solution.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What do those wretched creatures want?

Button text key: `STH_nemesis.20.b`

### Effects

- **Response text:** The Reman's are insisting on an equal status within the Empire and relocation from Remus to a new world.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Prepare the Senate for the \[Root.GetRulerTitle\]'s arrival.

Button text key: `STH_nemesis.20.c`

### Effects

- **Response text:** At once ...
- Trigger event [STH_nemesis.30](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 50`
- **More likely (x10000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)

## Option 4 of 4: Enough is enough, the Reman's must die.

Button text key: `STH_nemesis.20.d`

### Effects

- **Response text:** Understood...
- Gain Influence -250, Energy Credits -1500, Dilithium -100
- Trigger event [STH_nemesis.21](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 20`
- **Blocked** if Global flag *"galactic_war_YES"* is set

### Triggers events

- [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Time to end the Reman threat](https://www.stnewhorizons.org/ai/events/STH_nemesis.21.md) (`STH_nemesis.21`) - from option 4
- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`) <- **this event**

## Flags set by this event

`talaura`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
