# Andorian troops on Paan Mokar

- **Type:** Event
- **ID:** `STH_andorian_flavour.14`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.14](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Andorian troops on Paan Mokar (text key `STH_andorian_flavour.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andor_weytahn_2` ([image](https://www.stnewhorizons.org/pictures/andor_weytahn2.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Our sentry outposts in the DX Cancri system have detected Andorian military troops on surface of Paan Mokar, which is a direct violation of the Territorial Compromise Treaty of 2050. This is a clear act of agression against our borders and once again puts Vulcan at risk, to make matters more confusing the Andorian General on the planet has only agreed to speak with us if the Human's are present.

## Trigger Conditions

The event can only fire if:

- Country flag *"vulcan_high_command"* is set
- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_federation_of_planets_member"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Remember this as target *"planet_weytahn"*
  - **Create Pop Group:**
    - Species: Event Target:AndorianSpecies
  - **Create Pop Group:**
    - Species: Event Target:AndorianSpecies
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Humanoid**
    - Kill Single Pop: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Vulcan
  - **Create Pop Group:**
    - Species: Event Target:VulcanSpecies
  - **Create Pop Group:**
    - Species: Event Target:VulcanSpecies
- **For every country:**
  - **Where:**
    - Has communications with Target "vulcan high command"
    - **None of these:**
      - Is the same as Target "vulcan high command"
      - Is the same as Target "andorian empire"
  - Trigger event [STH_andorian_flavour.15](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.15.md)

## Options (2)

1. Request Starfleet's help.
2. There is no need for Human involvement.

## Option 1 of 2: Request Starfleet's help.

Button text key: `STH_andorian_flavour.14.a`

### Effects

- Gain Influence -10
- Set country flag *"andor_weytahn_hostage"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Apply modifier **"Andorian Siege of Weytahn"** for 3600 days
- **Pick a random country:**
  - **Where:**
    - Is an Earth story empire
  - Trigger event [STH_andorian_flavour.24](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`)

### Flags set

`andor_weytahn_hostage`

## Option 2 of 2: There is no need for Human involvement.

Button text key: `STH_andorian_flavour.14.b`

### Effects

- Set country flag *"andor_weytahn_help_rejected"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Apply modifier **"Andorian Siege of Weytahn"** for 3600 days
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - **Randomly choose one of:**
      - **90:**
        - **Pick a random country:**
          - **Where:**
            - Country flag *"andorian_empire"* is set
          - Trigger event [STH_andorian_flavour.16](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.16.md) after 20 days
        - **Pick a random owned ship:**
          - **Where:**
            - Ship class is **Military Ship**
          - Trigger event [STH_andorian_flavour.19](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.19.md) after 20 days
      - **10:**
        - **Pick a random country:**
          - **Where:**
            - Country flag *"andorian_empire"* is set
          - Trigger event [STH_andorian_flavour.22](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.22.md) after 20 days
        - **Pick a random owned ship:**
          - **Where:**
            - Ship class is **Military Ship**
          - Trigger event [STH_andorian_flavour.21](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.21.md) after 20 days
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - **Enable special project:**
      - Name: Send in Strike Team
      - Location: Event Target:Planet Weytahn

### Triggers events

- [Vulcan escalates Weytahn conflict](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.16.md) (`STH_andorian_flavour.16`)
- [Raid unsuccessful](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.19.md) (`STH_andorian_flavour.19`)
- [Andorian forces captured](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.21.md) (`STH_andorian_flavour.21`)
- [Our forces removed from Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.22.md) (`STH_andorian_flavour.22`)

### Flags set

`andor_weytahn_help_rejected`

## Triggered By (1)

Events that fire this event:

- [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`) - via option 2 "Approve the action.", option 3 "Approve the action."

## Triggers (6)

Events this event fires:

- [Andor seizes former colony](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.15.md) (`STH_andorian_flavour.15`) - from the event's own effects (not a specific option)
- [Vulcan escalates Weytahn conflict](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.16.md) (`STH_andorian_flavour.16`) - from option 2
- [Raid unsuccessful](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.19.md) (`STH_andorian_flavour.19`) - from option 2
- [Andorian forces captured](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.21.md) (`STH_andorian_flavour.21`) - from option 2
- [Our forces removed from Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.22.md) (`STH_andorian_flavour.22`) - from option 2
- [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`) - from option 1

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) <- **this event**

## Flags set by this event

`andor_weytahn_help_rejected`, `andor_weytahn_hostage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
