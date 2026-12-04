# Weytahn request rejected

- **Type:** Event
- **ID:** `STH_andorian_flavour.13`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Weytahn request rejected (text key `STH_andorian_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_1` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Rather predictably the Vulcans have refused to listen to reason and have rejected our demand to return Weytahn to us, it seems they will only listen to a show of force.

Our generals have recommended sending a strike team to the planet's surface and setting up a garrison, this action will bring those fools in the High Council back to the negotiating table.

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_federation_of_planets_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - Remember this as target *"planet_weytahn"*
  - **The star system:**
    - **Add Claims:**
      - Who: Event Target:Andorian Empire

## Options (3)

1. Approve the action.
2. Approve the action.
3. Approve the action.

## Option 1 of 3: Approve the action.

Button text key: `STH_andorian_flavour.13.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Weytahn
  - **The star system:**
    - Has Access Fleet: Event Target:Andorian Empire

### Effects

- **Enable special project:**
  - Name: Reclaim Weytahn
  - Location: Event Target:Planet Weytahn

## Option 2 of 3: Approve the action.

Button text key: `STH_andorian_flavour.13.b`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any Galaxy Planet:**
  - Has Carrier Flag: Planet Weytahn
  - **The star system:**
    - **Not:** Has Access Fleet: Event Target:Andorian Empire

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Is a Vulcan story empire
    - Trigger event [STH_andorian_flavour.14](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) after 10 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"andorian_empire"* is set
    - Trigger event [STH_andorian_flavour.31](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.31.md) after 10 days

### Triggers events

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- [Troops successfully deployed to Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.31.md) (`STH_andorian_flavour.31`)

## Option 3 of 3: Approve the action.

Button text key: `STH_andorian_flavour.13.b`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - Trigger event [STH_andorian_flavour.14](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) after 10 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Trigger event [STH_andorian_flavour.31](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.31.md) after 10 days

### Triggers events

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- [Troops successfully deployed to Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.31.md) (`STH_andorian_flavour.31`)

## Triggered By (1)

Events that fire this event:

- [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`) - via option 1 "Your emotional threats do not concern us."

## Triggers (2)

Events this event fires:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - from option 2, option 3
- [Troops successfully deployed to Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.31.md) (`STH_andorian_flavour.31`) - from option 2, option 3

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
