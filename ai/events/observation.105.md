# Rogue Scientist Consolidates Power

- **Type:** Event
- **ID:** `observation.105`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.105](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Rogue Scientist Consolidates Power (text key `observation.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_enlightenment_failure` ([image](https://www.stnewhorizons.org/pictures/enlightenment_failure.webp))
- **Source file:** `observation_events.txt`

## Description

We have received alarming reports from the surface of \[pre_ftl_planet.GetName\]. It looks like our rogue scientist is consolidating power - \[missing_scientist.GetHeShe\] \[missing_scientist.GetHasHave\] given one of the feudal kingdoms access to advanced weaponry, and they are now in the process of conquering the rest of the \[pre_ftl_planet.GetPlanetMoon\] in \[missing_scientist.GetHisHer\] name.

A plan has been proposed to forcibly extract \[missing_scientist.GetHimHer\], but it will require significant ground forces. There is no telling what effect this will have on the native population, as many have come to see \[missing_scientist.GetHimHer\] as a god.

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Scientist Revealed
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Remove planet flag *"scientist_revealed"*
  - **The owner:**
    - **Set Pre Ftl Age Effect:**
      - PRE FTL AGE: Machine Age
    - +90 Set Awareness
- **Target "pre ftl country":**
  - Set country flag *"new_machine_age"* (360 days)

## Options (2)

1. The operation is a go. Remove \[missing_scientist.GetHimHer\].
2. It would only make things worse...

## Option 1 of 2: The operation is a go. Remove \[missing_scientist.GetHimHer\].

Button text key: `observation.105.a`

### Effects

- **The source:**
  - **Enable special project:**
    - Name: Extract Missing Scientist
    - Location: Event Target:Pre Ftl Planet
    - Owner: Root

## Option 2 of 2: It would only make things worse...

Button text key: `observation.105.b`

## After Effects

Executed after the player has picked an option (whichever it is):

- *\[pre_ftl_country.GetName\]: Advances to the \[pre_ftl_country.GetNewAge\].*
- **Tooltip info:**
  - +100 Add Awareness
- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Remove country flag *"new_machine_age"*

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md)
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`)
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`)
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`) <- **this event**

## Flags set by this event

`new_machine_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
