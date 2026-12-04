# Polaron Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1007`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1007](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Polaron Technology Breakthrough (text key `STH_technology.1007.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced polaron weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Polaron Weaponry Breakthrough
- **Not:** Country flag *"tech_specialization_polaron_beam_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_polaron_beam_decision"*

## Options (4)

1. Can you provide more information?
2. Charged Polaron Beams
3. Neutral Particle Weaponry
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in space-to-space polaron weapons, we must decide between 2 technological paths. Charged Polaron Beam: A rather straightforward upgrade to our already powerful polaron beam weapons, this modification increases the phase variable of the beam to allow the weapon to also tear through the hull material of enemy vessels. Neutral Particle Weaponry: A different direction entirely from our specialized and expensive weapons, this more primitive and brute-force weapon harkens back to the days of simple particle cannons, which is designed to blast through hull material. These weapons are both more efficient and powerful than a typical polaron beam.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Charged Polaron Beams

Button text key: `STH_technology.1007.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Charged Polaron Beam
    - Message: **no**

## Option 3 of 4: Neutral Particle Weaponry

Button text key: `STH_technology.1007.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Neutral Particle Weaponry
    - Message: **no**

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1007](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Polaron Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1007.md) (`STH_technology.1007`) <- **this event**

## Flags set by this event

`tech_specialization_polaron_beam_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
