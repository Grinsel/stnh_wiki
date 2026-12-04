# Incoming communication from Vulcan

- **Type:** Event
- **ID:** `STH_andorian_flavour.24`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.24](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Incoming communication from Vulcan (text key `STH_andorian_flavour.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `vulcan_room` ([image](https://www.stnewhorizons.org/pictures/vulcan_room.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we come to you in an uncustomary position of formally requesting aid from your Starfleet. A few days ago a contingent of armed forces from the Andorian Empire unlawfully broke a long-established treaty between our worlds and placed troops on the Vulcan colony at Paan Mokar.

The logical response is to attempt a diplomatic solution, however the Andorians rarely act logically.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Planet Weytahn
  - Remember this as target *"planet_weytahn"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"vulcan_leader"*

## Options (3)

1. Agree to help.
2. Refuse to help.
3. Agree to help.

## Option 1 of 3: Agree to help.

Button text key: `STH_andorian_flavour.24.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Cease Fire
  - Location: Event Target:Planet Weytahn
- Apply opinion modifier *"opinion_small_boost"* towards Target "andorian empire"
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **If the following is true:**
    - **Not:** Has Established Contact: Event Target:United Earth
  - **Then do:**
    - **Establish Contact:**
      - Who: Event Target:United Earth
      - Location: Event Target:Planet Weytahn
  - Apply opinion modifier *"opinion_small_boost"* towards Target "united earth"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 3: Refuse to help.

Button text key: `STH_andorian_flavour.24.b`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"vulcan_high_command"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "united earth"
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **If the following is true:**
    - **Not:** Has Established Contact: Event Target:United Earth
  - **Then do:**
    - **Establish Contact:**
      - Who: Event Target:United Earth
      - Location: Event Target:Planet Weytahn

## Option 3 of 3: Agree to help.

Button text key: `STH_andorian_flavour.24.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_andorian_flavour.25](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md) after 30 days
- Apply opinion modifier *"opinion_small_boost"* towards Target "andorian empire"
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - Apply opinion modifier *"opinion_small_boost"* towards Target "united earth"

### Triggers events

- [`STH_andorian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md)

## Triggered By (1)

Events that fire this event:

- [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`) - via option 1 "Request Starfleet's help."

## Triggers (1)

Events this event fires:

- [`STH_andorian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.25.md) - from option 3

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_andorian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.10.md)
- depth 1: [Weytahn](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.11.md) (`STH_andorian_flavour.11`)
- depth 2: [Incoming Message from Andorian Empire](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.12.md) (`STH_andorian_flavour.12`)
- depth 3: [Weytahn request rejected](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.13.md) (`STH_andorian_flavour.13`)
- depth 4: [Andorian troops on Paan Mokar](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.14.md) (`STH_andorian_flavour.14`)
- depth 5: [Incoming communication from Vulcan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.24.md) (`STH_andorian_flavour.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
