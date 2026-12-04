# Ethical changes on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2032`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2032](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2032)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Ethical changes on \[pre_ftl_planet.GetName\] (text key `observation.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_happy_reunion` ([image](https://www.stnewhorizons.org/pictures/happy_reunion.webp))
- **Source file:** `observation_events.txt`

## Description

The natives on \[pre_ftl_planet.GetName\] have not only become enamored with our technology, but our advisors report that they are also beginning to emulate our ways.

They seem to have largely adopted our philosophy of peace and non-violence. Since our arrival, conflict between the various \[pre_ftl_species.GetName\] culture groups has all but ceased.

## Trigger Conditions

The event can only fire if:

- Is Pacifist
- **Any Observed Pre Ftl Within Border:**
  - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Is not Pacifist
  - **Not:** Country flag *"pacifist_development"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - Is not Pacifist
    - **Not:** Country flag *"pacifist_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"pacifist_development"*
  - **Randomly choose one of:**
    - **75:**
      - Shift Ethic: Pacifist
    - **25:**
      - Shift Ethic: Fanatic Pacifist
  - **Every Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Pacifist
      - +1 PERCENTAGE

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *The people of \[pre_ftl_planet.GetName\] will turn towards pacifism.* (key `observation.2032.tt`)

## Triggered By (1)

Events that fire this event:

- [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2032.md) (`observation.2032`) <- **this event**

## Flags set by this event

`pacifist_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
