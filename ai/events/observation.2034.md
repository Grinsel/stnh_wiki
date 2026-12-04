# Ethical changes on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2034`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2034](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2034)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Ethical changes on \[pre_ftl_planet.GetName\] (text key `observation.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_grand_speech` ([image](https://www.stnewhorizons.org/pictures/grand_speech.webp))
- **Source file:** `observation_events.txt`

## Description

The natives on \[pre_ftl_planet.GetName\] have not only become enamored with our technology, but our advisors report that they are also beginning to emulate our ways.

We have served as a successful example, teaching them the value of strong, and united leadership. The \[pre_ftl_species.GetNamePlural\] now realize that this is the only way to achieve greatness as a civilization.

## Trigger Conditions

The event can only fire if:

- Is Authoritarian
- **Any Observed Pre Ftl Within Border:**
  - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - Is not Authoritarian
  - **Not:** Country flag *"authoritarian_development"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - Is not Authoritarian
    - **Not:** Country flag *"authoritarian_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"authoritarian_development"*
  - **Randomly choose one of:**
    - **75:**
      - Shift Ethic: Authoritarian
    - **25:**
      - Shift Ethic: Fanatic Authoritarian
  - **Every Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Authoritarian
      - +1 PERCENTAGE
  - **If the following is true:**
    - Is Democratic Authority: OR Is Oligarchic Authority:
  - **Then do:**
    - **Change government:**
      - Authority: Imperial

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

**Tooltip:** *The people of \[pre_ftl_planet.GetName\] will turn towards authoritarianism.* (key `observation.2034.tt`)

## Triggered By (1)

Events that fire this event:

- [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2034.md) (`observation.2034`) <- **this event**

## Flags set by this event

`authoritarian_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
