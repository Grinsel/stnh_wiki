# Vulcan hands Weytahn to Andoria

- **Type:** Event
- **ID:** `STH_andorian_flavour.32`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.32](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.32)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Vulcan hands Weytahn to Andoria (text key `STH_andorian_flavour.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_1` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Following our insistance the Vulcans have caved in and handed Weytahn and the surrounding territory back to the Andorian Empire. They clearly did not believe they could challenge our fleets in combat.

We should consider this matter resolved for now.

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_earth"* is set
  - Remember this as target *"tct_earth"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Remember this as target *"tct_vulcan"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Remember this as target *"tct_andor"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Remove Opinion Modifier:**
  - Who: Event Target:Tct Vulcan
  - Modifier: The 2050 Territorial Compromise Treaty
- **Add Trust:**
  - `amount = 25`
  - Who: Event Target:Tct Vulcan
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Remove Opinion Modifier:**
    - Who: Event Target:Tct Andor
    - Modifier: The 2050 Territorial Compromise Treaty
  - **Add Trust:**
    - `amount = 25`
    - Who: Event Target:Tct Andor

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`) - via option 2 "Paan Mokar shall be yours."

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Vulcan hands Weytahn to Andoria](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.32.md) (`STH_andorian_flavour.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
