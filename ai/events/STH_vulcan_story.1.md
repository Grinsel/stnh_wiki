# Listening Post on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.1`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Listening Post on P'Jem (text key `STH_vulcan_story.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

After careful analysis, the sub-Administrator of the V'Shar has advised that the monastery on \[pjem_planet.GetName\] is the most logical site to place a proposed stealth subspace listening post.

While the nature of the world as a religious focal point for many Vulcans is likely to cause dissatisfaction should it ever be revealed, concerns over potential threats from the \[andorianCountry.GetName\] can not be ignored.

If approved, the listening post would be constructed beneath the oldest monastery building.

## Trigger Conditions

The event can only fire if:

- Is Tng Era: **no**
- **For any relation where:**
  - Country flag *"andorian_empire"* is set
- Country flag *"vulcan_high_command"* is set
- **Not:** Country flag *"syrrannite_crisis"* is set
- Years passed: at least 1
- Are Story Events Allowed: **yes**
- **None of the following:**
  - **For any country where:**
    - **For any subject where:**
      - Country flag *"andorian_empire"* is set
    - **For any subject where:**
      - Country flag *"vulcan_high_command"* is set
- **For any owned planet where:**
  - Has Carrier Flag: Pjem Planet
- Sth Random Maps: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Pjem Planet
  - Remember this as target *"pjem_planet"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this as target *"andorianCountry"*

## Options (3)

1. Build the listening post.
2. Build the listening post.
3. \[pjem_planet.GetName\] will not be militarised.

## Option 1 of 3: Build the listening post.

Button text key: `STH_vulcan_story.1.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 100

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Gain Minerals -100
- **Enable special project:**
  - Name: Construct Subspace Listening Post
  - Owner: Root
  - Location: Event Target:Pjem Planet
- ***Behind the scenes:***
  - Set country flag *"pjem_crisis"* (1440 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`pjem_crisis`

## Option 2 of 3: Build the listening post.

Button text key: `STH_vulcan_story.1.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 100

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Gain Minerals -100
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Pjem Planet
  - **The planet:**
    - **Carrier Event:**
      - Id: STH Vulcan Story.2
      - `days = 60`
      - +10
- ***Behind the scenes:***
  - Set country flag *"pjem_crisis"* (1440 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`pjem_crisis`

## Option 3 of 3: \[pjem_planet.GetName\] will not be militarised.

Button text key: `STH_vulcan_story.1.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggered By (1)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) - via option 1 "Ensure the formation of the UFP."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`)
- depth 11: [Listening Post on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1.md) (`STH_vulcan_story.1`) <- **this event**

## Flags set by this event

`pjem_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
