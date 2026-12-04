# Weytahn

- **Type:** Event
- **ID:** `STH_andorian_flavour.11`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.11](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Weytahn (text key `STH_andorian_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_1` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

For too long those arrogant pointed eared fools in the Vulcan High Command have defied the unjust agreements made in the Territorial Compromise Treaty and have kept us away from Weytahn. A world that rightly belonged to us after the hard work that our settlers put into transforming this world.

It is time we reclaimed what belongs to us.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 2
- Target "vulcan high command" exists
- Country flag *"andorian_empire"* is set
- Has Established Contact: Event Target:United Earth

## Options (2)

1. Demand the return of Weytahn.
2. We have different objectives.

## Option 1 of 2: Demand the return of Weytahn.

Button text key: `STH_andorian_flavour.11.a`

### Effects

- Gain Unity -10
- Set country flag *"andor_weytahn_claimed"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Trigger event [STH_andorian_flavour.12](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) after 5 days (random delay up to 3 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Triggers events

- [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)

### Flags set

`andor_weytahn_claimed`

## Option 2 of 2: We have different objectives.

Button text key: `STH_andorian_flavour.11.b`

### Effects

- Set country flag *"andor_weytahn_rejected"*

### Flags set

`andor_weytahn_rejected`

## Triggered By (1)

Events that fire this event:

- [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`) - from option 1

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`) <- **this event**

## Flags set by this event

`andor_weytahn_claimed`, `andor_weytahn_rejected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
