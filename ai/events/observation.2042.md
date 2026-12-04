# Technological Development: Setback on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2042`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2042](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Technological Development: Setback on \[pre_ftl_planet.GetName\] (text key `observation.2018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_friendly_enlightenment` ([image](https://www.stnewhorizons.org/pictures/friendly_enlightenment.webp))
- **Source file:** `observation_events.txt`

## Description

The oppressive, autocratic society on \[pre_ftl_planet.GetName\] has frustrated our efforts to raise the technological level of the \[pre_ftl_species.GetNamePlural\]. Individual thoughts and initiatives - on which science thrives - are discouraged among the \[pre_ftl_species.GetNamePlural\].

Their rampant authoritarianism has stymied the progress of our mission - the scientific advisors we sent report that it will likely take longer than expected.

## Trigger Conditions

The event can only fire if:

- Is Egalitarian
- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Is Authoritarian
  - **Not:** Country flag *"egal_vs_auth_development"* is set
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - Situation Progress: more than 400

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - Is Authoritarian
    - **Not:** Country flag *"egal_vs_auth_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"egal_vs_auth_development"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - -384 Add Situation Progress

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *\[pre_ftl_country.GetName\]: -20% Technological Progression.* (key `observation.2018.tt`)

## Triggered By (1)

Events that fire this event:

- [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md)
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2042.md) (`observation.2042`) <- **this event**

## Flags set by this event

`egal_vs_auth_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
