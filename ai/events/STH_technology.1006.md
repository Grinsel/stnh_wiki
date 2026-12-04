# Anti-Proton Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1006`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1006](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1006)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Anti-Proton Technology Breakthrough (text key `STH_technology.1006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced antiproton weapons technologies. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Is not an Assimilator
- Last Increased Tech: Antiproton Weaponry Breakthrough
- **Not:** Country flag *"tech_specialization_anti_decision"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Physics Scientist: **yes**
- Set country flag *"tech_specialization_anti_decision"*

## Options (4)

1. Can you provide more information?
2. Anti-Photon Beams
3. Tunneling Proton Beams
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, following a breakthrough in space-to-space antimatter based weaponry, we must decide between 2 technological paths. Anti-Photon Beam: Seen by most species as nothing more than a curiosity in laser weaponry, anti-photon based weapons were never taken seriously due to the relatively low energy threshold of each anti-photon. While these weapons will always cause less damage, they do however cause exotic damage that can pierce shielding. Tunneling Proton Beam: Harnessing the expertise we have in quantum theory, we are capable of producing a highly compressed tunneling beam of protons that can cause a great deal of armour penetration.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Anti-Photon Beams

Button text key: `STH_technology.1006.a`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Antiphoton Beam
    - Message: **no**

## Option 3 of 4: Tunneling Proton Beams

Button text key: `STH_technology.1006.b`

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Tunneling Proton Beam
    - Message: **no**

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1006](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md) - via its own effects (not a specific option)
- [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`) - from option 4

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_technology.6`](https://www.stnewhorizons.org/ai/events/STH_technology.6.md)
- depth 1: [Anti-Proton Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1006.md) (`STH_technology.1006`) <- **this event**

## Flags set by this event

`tech_specialization_anti_decision`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
