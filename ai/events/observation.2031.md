# Ethical changes on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2031`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2031](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2031)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Ethical changes on \[pre_ftl_planet.GetName\] (text key `observation.2030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_friendly_infiltration` ([image](https://www.stnewhorizons.org/pictures/friendly_infiltration.webp))
- **Source file:** `observation_events.txt`

## Description

After working closely with our scientists and advisors on \[pre_ftl_planet.GetName\], the \[pre_ftl_species.GetNamePlural\] seem to have developed a deep interest in all things that are alien to them.

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - **None of these:**
    - Is Xenophobe
    - Is Xenophile
  - **Not:** Country flag *"major_xenophile_development"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Societal Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - **None of these:**
      - Is Xenophobe
      - Is Xenophile
    - **Not:** Country flag *"major_xenophile_development"* is set
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"major_xenophile_development"*
  - **Randomly choose one of:**
    - **75:**
      - Shift Ethic: Xenophile
    - **25:**
      - Shift Ethic: Fanatic Xenophile
  - **Every Owned Pop Group:**
    - **Where:**
      - Has Any Ethic: **yes**
    - **Pop Group Transfer Ethic:**
      - $CURRENT$: This
      - ETHOS: Xenophile
      - +1 PERCENTAGE

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

**Tooltip:** *The people of \[pre_ftl_planet.GetName\] will grow more xenophilic.* (key `observation.2031.tt`)

## Triggered By (1)

Events that fire this event:

- [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`observation.2029`](https://www.stnewhorizons.org/ai/events/observation.2029.md)
- depth 1: [Ethical changes on \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2031.md) (`observation.2031`) <- **this event**

## Flags set by this event

`major_xenophile_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
