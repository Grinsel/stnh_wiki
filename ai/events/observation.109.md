# Missile Strikes Observation Post!

- **Type:** Event
- **ID:** `observation.109`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.109](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Missile Strikes Observation Post! (text key `observation.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `observation_events.txt`

## Description

Earlier today, a barrage of surface-to-space missiles was launched from the surface of \[pre_ftl_planet.GetName\] at our Observation Post! The station was destroyed with no survivors.

There can be no doubt that the \[GetPreFTLLower\] civilization on the \[pre_ftl_planet.GetPlanetHabitat\]'s surface is continuing to advance at an incredible rate - despite the fact that we removed the influence of their so-called 'god.' The technology \[missing_scientist.GetHeShe\] gave them must have triggered a lasting scientific revolution.

## Trigger Conditions

The event can only fire if:

- **Target "pre ftl planet":**
  - Has Carrier Flag: Extraction Continued Development
  - **The owner:**
    - Is Regular Pre Ftl: **yes**
  - Has Observation Outpost: **yes**
  - **Observation Outpost Owner:**
    - Country flag *"missing_scientist_chain"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet":**
  - Remove planet flag *"extraction_continued_development"*
- **Target "pre ftl country":**
  - **Set Pre Ftl Age Effect:**
    - PRE FTL AGE: Early Space Age
  - Set country flag *"extraction_teched_up"*
  - Set country flag *"new_early_space_age"* (360 days)

## Options (1)

1. This is why we have a directive of noninterference.

## Option 1 of 1: This is why we have a directive of noninterference.

Button text key: `observation.109.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: Advances to the \[pre_ftl_country.GetNewAge\].* (key `advance_to_age_tt`)

### Effects

- ***Behind the scenes:***
  - Remove country flag *"missing_scientist_chain"*
  - Set country flag *"extracted_holy_savior"*
  - *@event_target = true*
  - `pre_ftl_country = true`
  - Trigger event [observation.110](https://www.stnewhorizons.org/ai/events/observation.110.md) after 20 days (random delay up to 10 days)

### Triggers events

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`)

### Flags set

`extracted_holy_savior`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Target "pre ftl planet.observation outpost":**
  - Dismantle: **yes**

## Triggered By (1)

Events that fire this event:

- [Successful Extraction](https://www.stnewhorizons.org/ai/events/observation.106.md) (`observation.106`) - via option 1 "At least one problem has been dealt with."

## Triggers (1)

Events this event fires:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`) - from option 1

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md)
- depth 2: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.110.md) (`observation.110`)
- depth 4: [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.109.md) (`observation.109`) <- **this event**

## Flags set by this event

`extracted_holy_savior`, `extraction_teched_up`, `new_early_space_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
