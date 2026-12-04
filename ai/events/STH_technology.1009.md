# Xeno-relations Technology Breakthrough

- **Type:** Event
- **ID:** `STH_technology.1009`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1009](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1009)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** Xeno-relations Technology Breakthrough (text key `STH_technology.1009.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_technology_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], my name is \[scientist.GetName\] and I've been leading a team researching advanced studies into non-\[Root.GetSpeciesName\] behavioural trends. I'm pleased to announce that we've made a substantial breakthrough, offering us a number of potential applications to pursue.

Please let us know which of the following avenues you wish us to develop.

## Trigger Conditions

The event can only fire if:

- Last Increased Tech: The Divergent Path
- Is not an Assimilator

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Save Society Scientist: **yes**

## Options (4)

1. Can you provide more information?
2. Adaptive Linguacode Translator
3. Institute for Slave Labour
4. Ask again in six months.

## Option 1 of 4: Can you provide more information?

Button text key: `STH_technology.1000.q`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Certainly, \[Root.GetRulerTitle\]. As you know, our advances into xeno studies, linguistics and biology have led to a revolution of sorts in our understanding of the alien mind set. We need to make a decision between two wildly conflicting ideologies, each offering their own path of technological evolution. Adaptive Linguacode Translator: This is but the very first step in a list of technologies that deal with inter-species diplomacy, cooperation and trade. Selecting this path allows for the research of benefits to trade attractiveness, unique modules, special buildings and much more. This option can't be selected by xenophobe empires. Institute for Slave Labour: This specialisation opens a path of technologies that deal with slavery, authority and control. It is vital for empires that want to maximize the productivity of their slaves, even at the expense of future relations and commerce. This option can't be selected by xenophile empires.

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Option 2 of 4: Adaptive Linguacode Translator

Button text key: `STH_technology.1009.a`

### Requires

The option can only be picked if:

- Non-Xenophobe Empires This option is only available to empires which do not hold xenophobic ethics.
- **None of these:**
  - Has **Xenophobe** ethic
  - Has **Fanatic Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Adaptive Linguacode Translator
    - Message: **no**

## Option 3 of 4: Institute for Slave Labour

Button text key: `STH_technology.1009.b`

### Requires

The option can only be picked if:

- Non-Xenophile Empires This option is only available to empires which do not hold xenophilic ethics.
- **None of these:**
  - Has **Xenophile** ethic
  - Has **Fanatic Xenophile** ethic

### Effects

- ***Behind the scenes:***
  - **Give Technology:**
    - Tech: Institute for Slave Labour
    - Message: **no**

## Option 4 of 4: Ask again in six months.

Button text key: `STH_remind_6_months`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_technology.1009](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Triggered By (2)

Events that fire this event:

- [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md) - via its own effects (not a specific option)
- [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`) - via option 4 "Ask again in six months."

## Triggers (1)

Events this event fires:

- [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`) - from option 4

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.1`](https://www.stnewhorizons.org/ai/events/STH_technology.1.md)
- depth 1: [Xeno-relations Technology Breakthrough](https://www.stnewhorizons.org/ai/events/STH_technology.1009.md) (`STH_technology.1009`) <- **this event**
- depth 1: [Destroyer Prototype](https://www.stnewhorizons.org/ai/events/STH_technology.1100.md) (`STH_technology.1100`)
- depth 1: [Galactic Sponsorship](https://www.stnewhorizons.org/ai/events/STH_technology.1405.md) (`STH_technology.1405`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
