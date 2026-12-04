# USS Vengeance Defeated

- **Type:** Event
- **ID:** `STH_federation_story.910`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.910](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.910)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** USS Vengeance Defeated (text key `STH_federation_story.910.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

An angry fireball engulfs the mighty Vengeance taking with it Khan and his vendetta against Starfleet.

It may never be clear why he haboured such hatred for this alternative version of the Federation, but the threat he carried has been eliminated.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"AugmentsCountryKhan"* is set
- Country flag *"federation_vengeance_war"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_federation_story.910 - Vengeance Destroyed"*
- **The source:**
  - Destroy country: yes

## Options (2)

1. Contact the Enterprise, time for answers.
2. We may never know.

## Option 1 of 2: Contact the Enterprise, time for answers.

Button text key: `STH_federation_story.910.a`

### Requires

The option can only be picked if:

- **Any Galaxy Fleet:**
  - Fleet flag *"kelvin_enterprise_fleet"* is set

### Effects

- Trigger event [STH_federation_story.912](https://www.stnewhorizons.org/ai/events/STH_federation_story.912.md) after 3 days
- Remove country flag *"federation_vengeance_war"*

### Triggers events

- [Incoming hail from the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.912.md) (`STH_federation_story.912`)

## Option 2 of 2: We may never know.

Button text key: `STH_federation_story.910.b`

### Requires

The option can only be picked if:

- **None of the following:**
  - **Any Galaxy Fleet:**
    - Fleet flag *"kelvin_enterprise_fleet"* is set

### Effects

- Remove country flag *"federation_vengeance_war"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Incoming hail from the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.912.md) (`STH_federation_story.912`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [USS Vengeance Defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.910.md) (`STH_federation_story.910`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [USS Vengeance Defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.910.md) (`STH_federation_story.910`) <- **this event**
- depth 1: [Incoming hail from the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.912.md) (`STH_federation_story.912`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
