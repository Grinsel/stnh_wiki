# Disruptor Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1004`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1004](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Disruptor Technology Breakthrough (text key `STH_technology.1004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced disruptor weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Disruptor Weaponry Breakthrough
- Uses Disruptor Weapons Any: **yes**
- **Not:** Country flag *"tech_specialization_disruptor_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_disruptor_decision"*

## Options (6)

1. Can you provide more information?
2. Tetryonic Pulse Disruptor Cannons
3. Tetryonic Pulse Beam Disruptors
4. Plasma Cannon Disruptors
5. Plasma Beam Disruptors
6. Ask again in six months.

## Option 1 of 6: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in space-to-space disruptor weaponry, we must decide between 4 technological paths. Tetryonic Pulse Disruptor Cannon: These weapons utilise short bursts or pulses in order to weaken and pierce the shields of enemy vessels. This option is only available to Klingons. Tetryonic Pulse Beam Disruptor : Like the Tetryonic Disruptor cannons, the beam weapons can't cause significant damage and piercing to shields, one of the main drawbacks of disruptor weaponry. Plasma Cannon Disruptors: Highly charged plasma projectiles, this cannon can cause significant damage to the armour of an enemy ship. Plasma Beam Disruptors: Fine-tuning the plasma beam allows the weapon to act almost like a tunneling particle weapon, granting it significant ability to penetrate armor. This option is only available to the Romulans.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 6: Tetryonic Pulse Disruptor Cannons

Button text key: `STH_technology.1004.a`

### Requires

The option can only be picked if:

- Klingon This option is only available to the Klingon species.Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tetryonic Pulse Disruptor Cannon
    - Message: **no**

## Option 3 of 6: Tetryonic Pulse Beam Disruptors

Button text key: `STH_technology.1004.b`

### Requires

The option can only be picked if:

- Non-Romulan This option is not available to the Romulan species.**Not:** Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tetryonic Pulse Disruptor Beam
    - Message: **no**

## Option 4 of 6: Plasma Cannon Disruptors

Button text key: `STH_technology.1004.c`

### Requires

The option can only be picked if:

- Non-Klingon This option is not available to the Klingon species.**Not:** Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Plasma Disruptor Cannon
    - Message: **no**

## Option 5 of 6: Plasma Beam Disruptors

Button text key: `STH_technology.1004.d`

### Requires

The option can only be picked if:

- Romulan This option is only available to the Romulan species.Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Plasma Disruptor Beam
    - Message: **no**

## Option 6 of 6: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1004](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`) - via option 6 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`) - from option 6

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Disruptor Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1004.md) (`STH_technology.1004`) <- **this event**

## Flags set by this event

`tech_specialization_disruptor_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
