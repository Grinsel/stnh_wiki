# Warp Engine Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1000`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1000](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Warp Engine Technology Breakthrough (text key `STH_technology.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching advanced warp technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Uses Warp Cores: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Exploration Warp Core
3. Military Warp Core
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in warp engine technology we must make a decision between two technological paths. Exploration Warp Engines: These warp engines tend to rely on a single, powerful warp core, which offers greater range and speed and can provide more power to the rest of the ship. This comes at the expense of higher costs. I recommend we opt for these engines should you wish to rely on larger ships that require a great deal of power. Combat Warp Engines: These warp engines operate at higher frequencies than typical warp engines, providing more responsiveness and being able to quickly warp out of combat situations. They also offer a more significant bonus to the defensive and offensive capabilities of the ship. I recommend using these engines should you wish to rely on smaller, faster ships.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Exploration Warp Core

Button text key: `STH_technology.1000.a`

### Requires

The option can only be picked if:

- Matter/Anti-matter Users This option is only available to empires which utilise matter/anti-matter propulsion systems.Uses Warp Cores: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Main-Stage Flux-Chiller
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 9999`

## Option 3 of 4: Military Warp Core

Button text key: `STH_technology.1000.b`

### Requires

The option can only be picked if:

- Matter/Anti-matter Users This option is only available to empires which utilise matter/anti-matter propulsion systems.Uses Warp Cores: **yes**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Dedicated Dilithium Crystal Circuit
    - Message: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1000](https://www.stnewhorizons.org/ai/events/STH_technology.1000.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Warp Engine Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1000.md) (`STH_technology.1000`)

## Triggered By (2)

Events that fire this event:

- [`STH_technology.8`](https://www.stnewhorizons.org/ai/events/STH_technology.8.md) - via its own effects (not a specific option)
- [Warp Engine Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1000.md) (`STH_technology.1000`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Warp Engine Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1000.md) (`STH_technology.1000`) - from option 4

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_technology.8`](https://www.stnewhorizons.org/ai/events/STH_technology.8.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.8`](https://www.stnewhorizons.org/ai/events/STH_technology.8.md)
- depth 1: [Warp Engine Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1000.md) (`STH_technology.1000`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
