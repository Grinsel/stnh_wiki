# Technological Development: Setback on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2041`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2041](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2041)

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

Our efforts to enlighten the \[pre_ftl_species.GetNamePlural\] and lead them on the true path towards the stars have been frustrated. Our religious and scientific advisors on \[pre_ftl_planet.GetName\] report a troubling lack of faith on behalf of the native population. They are willing to accept our technology readily enough, but not the spiritual lessons required to use it responsibly.

This has significantly hampered our mission to guide the \[pre_ftl_species.GetNamePlural\] to enlightenment. It will take longer than the signs ordained.

## Trigger Conditions

The event can only fire if:

- Is Spiritualist
- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Is Materialist
  - **Not:** Country flag *"spir_vs_mat_development"* is set
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - Situation Progress: more than 400

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - Is Materialist
    - **Not:** Country flag *"spir_vs_mat_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"spir_vs_mat_development"*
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
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2041.md) (`observation.2041`) <- **this event**

## Flags set by this event

`spir_vs_mat_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
