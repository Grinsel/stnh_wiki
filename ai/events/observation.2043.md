# Technological Development: Setback on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2043`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2043](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2043)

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

Anarchy reigns supreme on the surface of \[pre_ftl_planet.GetName\], and our advisors are having a difficult time teaching modern science to the \[pre_ftl_species.GetNamePlural\]. At times it seems that every scientist has a different vision for the project, with no regard for the needs of their team or for the common good.

Our mission of enlightenment continues, despite the misguided egalitarianism displayed by the local population, but it will take longer than expected.

## Trigger Conditions

The event can only fire if:

- Is Authoritarian
- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Is Egalitarian
  - **Not:** Country flag *"auth_vs_egal_development"* is set
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - Situation Progress: more than 400

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - Is Egalitarian
    - **Not:** Country flag *"auth_vs_egal_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"auth_vs_egal_development"*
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
- depth 1: [Technological Development: Setback on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2043.md) (`observation.2043`) <- **this event**

## Flags set by this event

`auth_vs_egal_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
