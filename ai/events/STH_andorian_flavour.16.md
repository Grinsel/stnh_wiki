# Vulcan escalates Weytahn conflict

- **Type:** Event
- **ID:** `STH_andorian_flavour.16`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.16](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Vulcan escalates Weytahn conflict (text key `STH_andorian_flavour.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_2` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn2.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Following our rightlful reclaiming of Weytahn the Vulcans have refused to negoiate or call in the Pink skins to aid the situation, instead they have launched a counter attack against our forces using the full force of their military. Many of our ground troops were killed in the attack and this is a clear act of war against the Andorian Empire and we must respond to this insult.

## Trigger Conditions

The event can only fire if:

- Country flag *"andorian_empire"* is set
- Target "vulcan high command" exists
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_federation_of_planets_member"* is set
- **Target "vulcan high command":**
  - Country flag *"vulcan_high_command"* is set
  - **None of these:**
    - Country flag *"confederacy_of_surak"* is set
    - Country flag *"united_federation_of_planets"* is set
    - Country flag *"united_federation_of_planets_member"* is set

## Options (2)

1. This means war!
2. This means war!

## Option 1 of 2: This means war!

Button text key: `STH_andorian_flavour.16.a`

### Effects

- **Declare War:**
  - **Target:** event_target:vulcan_high_command
  - Attacker War Goal: Wg Conquest
  - Name: Andorian Liberation Of Weytahn
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - Remove modifier **"Andorian Siege of Weytahn"**
- **Target "vulcan high command":**
  - Trigger event [STH_andorian_flavour.17](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.17.md)
- **For every country:**
  - **Where:**
    - Has communications with Target "vulcan high command"
    - **None of these:**
      - Is the same as Target "andorian empire"
  - Trigger event [STH_andorian_flavour.18](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.18.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

### Triggers events

- [Andor declares war](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.17.md) (`STH_andorian_flavour.17`)
- [Andor and Vulcan go to war](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.18.md) (`STH_andorian_flavour.18`)

## Option 2 of 2: This means war!

Button text key: `STH_andorian_flavour.16.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Weytahn
  - Remove modifier **"Andorian Siege of Weytahn"**
  - **The star system:**
    - **Remove Claims:**
      - Who: THIS
- **Target "vulcan high command":**
  - Trigger event [STH_andorian_flavour.20](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.20.md)

### Triggers events

- [Andoria backs down](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.20.md) (`STH_andorian_flavour.20`)

## Triggered By (1)

Events that fire this event:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - via option 2 "There is no need for Human involvement."

## Triggers (3)

Events this event fires:

- [Andor declares war](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.17.md) (`STH_andorian_flavour.17`) - from option 1
- [Andor and Vulcan go to war](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.18.md) (`STH_andorian_flavour.18`) - from option 1
- [Andoria backs down](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.20.md) (`STH_andorian_flavour.20`) - from option 2

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Vulcan escalates Weytahn conflict](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.16.md) (`STH_andorian_flavour.16`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
