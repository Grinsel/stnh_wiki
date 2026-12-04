# Phaser Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1003`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1003](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Phaser Technology Breakthrough (text key `STH_technology.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\], and I've been leading a team researching advanced phaser weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: Phaser Weaponry Breakthrough
- Uses Phaser Weapons Any: **yes**
- **Not:** Country flag *"tech_specialization_phaser_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_phaser_decision"*

## Options (5)

1. Can you provide more information?
2. Modulated Phasers
3. Tunnelling Phasers
4. Multiphased Phasers
5. Graviton Phasers

## Option 1 of 5: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in space-to-space phaser weaponry, we must decide between 4 technological paths. Modulated Phasers: Modulated phasers are capable of matching shield frequencies, ensuring more damage is applied to the shields. This option is only available to Humans or Federation. Tunneling Phasers: Tunneling Phasers are capable of piercing armour, ensuring some damage is applied directly to the hull. This option is not available to Cardassians. Multiphased Phasers: Multiphased Phasers are highly efficient at piercing enemy shields. This option is not available to Humans. Graviton Phasers: Graviton phasers utilise gravitons to disrupt the armour of hardened targets. This option is only available to the Cardassians.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 5: Modulated Phasers

Button text key: `STH_technology.1003.a`

### Requires

The option can only be picked if:

- Human This option is only available to the Human species.Country flag *"united_federation_of_planets"* is set OR Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Modulated Phaser Weaponry
    - Message: **no**

## Option 3 of 5: Tunnelling Phasers

Button text key: `STH_technology.1003.b`

### Requires

The option can only be picked if:

- Non-Cardassian This option is not available to the Cardassian species.**Not:** Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tunneling Phaser Weaponry
    - Message: **no**

## Option 4 of 5: Multiphased Phasers

Button text key: `STH_technology.1003.c`

### Requires

The option can only be picked if:

- Non-Human This option is not available to the Human species.**Not:** Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Multiphased Phaser Weaponry
    - Message: **no**

## Option 5 of 5: Graviton Phasers

Button text key: `STH_technology.1003.d`

### Requires

The option can only be picked if:

- Cardassian This option is only available to the Cardassian species.Species class is **Humanoid**

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Graviton-Phaser Weaponry
    - Message: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (1)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Phaser Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1003.md) (`STH_technology.1003`) <- **this event**

## Flags set by this event

`tech_specialization_phaser_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
