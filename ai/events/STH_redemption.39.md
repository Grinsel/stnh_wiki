# The Arbiter Has Spoken

- **Type:** Event
- **ID:** `STH_redemption.39`
- **Listed in:** [Events > STH_redemption](https://www.stnewhorizons.org/ai/events/groups/sth-redemption.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.39](https://www.stnewhorizons.org/events.html?namespace=STH_redemption&selectedEvent=STH_redemption.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_redemption` (faction: klingon, category: misc, 74 events)
- **Title:** The Arbiter Has Spoken (text key `STH_redemption.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_council` ([image](https://www.stnewhorizons.org/pictures/klingon_council.webp))
- **Source file:** `STH_redemption_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Arbiter has made their decision and believes that Gowron son of M'Rel played no part in the poisoning and later attempted assassination of the Chancellor. After studying the evidence they are in no doubt that Duras, conspiring with other forces is the traitor!

**Condition** (this text is used if):

- Country flag *"redemption_event_gowron_suggestion"* is set

## Description variant 2 of 2

The Arbiter has made their decision and believes that Duras of the House of Duras is the innocent party, and despite the rumors played no part in the attempted assassination of the Chancellor's life.

Instead the ambitious Gowron took it upon himself to open up a route to the Chancellorship.

**Condition** (this text is used if):

- Country flag *"redemption_event_duras_suggestion"* is set

## Options (2)

1. Gowron should be the new leader.
2. Duras should be the new leader.

## Option 1 of 2: Gowron should be the new leader.

Button text key: `STH_redemption.39.a`

### Effects

- Set global flag *"redemption_event_gowron"*
- Set country flag *"redemption_event_gowron"*
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set
    - Set country flag *"redemption_event_gowron"*
    - Trigger event [STH_redemption.40](https://www.stnewhorizons.org/ai/events/STH_redemption.40.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x2)** if Global flag *"STH_canon_mode_on"* is set
- **More likely (x5)** if Country flag *"redemption_event_gowron_suggestion"* is set

### Triggers events

- [Gowron the Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.40.md) (`STH_redemption.40`)

### Flags set

`redemption_event_gowron`

## Option 2 of 2: Duras should be the new leader.

Button text key: `STH_redemption.39.b`

### Effects

- Set global flag *"redemption_event_duras"*
- Set country flag *"redemption_event_duras"*
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set OR Country flag *"romulan_star_empire"* is set
    - Set country flag *"redemption_event_duras"*
    - Trigger event [STH_redemption.41](https://www.stnewhorizons.org/ai/events/STH_redemption.41.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **More likely (x5)** if Country flag *"redemption_event_duras_suggestion"* is set

### Triggers events

- [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.41.md) (`STH_redemption.41`)

### Flags set

`redemption_event_duras`

## Triggered By (2)

Events that fire this event:

- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`) - via option 1 "Gowron is the innocent party.", option 2 "Duras is the innocent party."
- [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.38.md) (`STH_redemption.38`) - via option 1 "Gowron is the innocent party.", option 2 "Duras is the innocent party."

## Triggers (2)

Events this event fires:

- [Gowron the Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.40.md) (`STH_redemption.40`) - from option 1
- [Duras Heir to the Empire](https://www.stnewhorizons.org/ai/events/STH_redemption.41.md) (`STH_redemption.41`) - from option 2

## Event Chain

Part of a chain of 26 events linked by triggering. Chain start: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.266`](https://www.stnewhorizons.org/ai/events/STH_fix.266.md)
- depth 1: [Time to Decide](https://www.stnewhorizons.org/ai/events/STH_redemption.37.md) (`STH_redemption.37`)
- depth 2: [The Arbiter Has Spoken](https://www.stnewhorizons.org/ai/events/STH_redemption.39.md) (`STH_redemption.39`) <- **this event**

## Flags set by this event

`redemption_event_duras`, `redemption_event_gowron`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
