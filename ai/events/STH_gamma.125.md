# Interference detected on Teplan

- **Type:** Event
- **ID:** `STH_gamma.125`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.125](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.125)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Interference detected on Teplan (text key `STH_gamma.125.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_quickening1` ([image](https://www.stnewhorizons.org/pictures/the_quickening_1.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Mighty Founder, our listening posts have detected outsiders from \[gamma_mission_teplan.GetName\] attempting to cure the Teplan Blight we inflicted upon the unruly Teplan people. It seems a team of their medical experts beamed down to the planets surface and spent a number of days seeking to undo the punishment we applied. The fleet left the system before we could send in the Jem'Hadar who took appropriate action to remind the Teplan's of our might.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"gamma_mission_teplan"* is set
  - Remember this as target *"gamma_mission_teplan"*

## Options (2)

1. This insult will not be allowed.
2. Take no action.

## Option 1 of 2: This insult will not be allowed.

Button text key: `STH_gamma.125.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "gamma mission teplan"
- Apply opinion modifier *"opinion_primitive_violation"* towards Target "gamma mission teplan"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:Gamma Mission Teplan
  - `days = 900`

## Option 2 of 2: Take no action.

Button text key: `STH_gamma.125.b`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "gamma mission teplan"
- **Pick a random country:**
  - **Where:**
    - Country flag *"gamma_mission_teplan"* is set
  - Remember this as target *"gamma_mission_teplan"*
  - Trigger event [STH_gamma.126](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`)

## Triggered By (2)

Events that fire this event:

- [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`) - via option 1 "Resume the journey."
- [The Quickening, a cure found](https://www.stnewhorizons.org/ai/events/STH_gamma.129.md) (`STH_gamma.129`) - via option 1 "The Teplans are cured."

## Triggers (1)

Events this event fires:

- [Incoming Transmission from the Dominion](https://www.stnewhorizons.org/ai/events/STH_gamma.126.md) (`STH_gamma.126`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Unable to find a cure for the Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.124.md) (`STH_gamma.124`)
- depth 5: [Interference detected on Teplan](https://www.stnewhorizons.org/ai/events/STH_gamma.125.md) (`STH_gamma.125`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
