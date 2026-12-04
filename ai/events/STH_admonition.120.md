# Fleet ready for inspection

- **Type:** Event
- **ID:** `STH_admonition.120`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.120](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.120)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Fleet ready for inspection (text key `STH_admonition.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Following the incredible progress made by the android workforce, the fleet is ready for an inspection by the Admiral selected to lead the mission into Romulan space. The hull plating has been polished and the consoles wiped down as \[admonition_scientist.GetName\] is ready to present the fleet for inspection.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_nova_rescue_country"* is set

## Options (2)

1. Prepare the fleet for inspection.
2. Prepare the fleet for inspection.

## Option 1 of 2: Prepare the fleet for inspection.

Button text key: `STH_admonition.120.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Rescue Fleet ready for inspection
  - Location: Event Target:Romulan Nova Rescue Planet
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Romulan Supernova
      - Set Situation Locked: **yes**
    - Trigger event [STH_admonition.156](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) after 2 days

### Triggers events

- [Rescue Fleet](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) (`STH_admonition.156`)

## Option 2 of 2: Prepare the fleet for inspection.

Button text key: `STH_admonition.120.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - Trigger event [STH_admonition.121](https://www.stnewhorizons.org/ai/events/STH_admonition.121.md) after 5 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_admonition.156](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) after 2 days

### Triggers events

- [`STH_admonition.121`](https://www.stnewhorizons.org/ai/events/STH_admonition.121.md)
- [Rescue Fleet](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) (`STH_admonition.156`)

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_admonition.121`](https://www.stnewhorizons.org/ai/events/STH_admonition.121.md) - from option 2
- [Rescue Fleet](https://www.stnewhorizons.org/ai/events/STH_admonition.156.md) (`STH_admonition.156`) - from option 1, option 2

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Romulan Empire requires aid](https://www.stnewhorizons.org/ai/events/STH_admonition.107.md) (`STH_admonition.107`)
- depth 1: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.108.md) (`STH_admonition.108`)
- depth 2: [`STH_admonition.112`](https://www.stnewhorizons.org/ai/events/STH_admonition.112.md)
- depth 3: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.113.md) (`STH_admonition.113`)
- depth 4: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.114.md) (`STH_admonition.114`)
- depth 5: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.117.md) (`STH_admonition.117`)
- depth 6: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.118.md) (`STH_admonition.118`)
- depth 7: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.115.md) (`STH_admonition.115`)
- depth 8: [Romulan Sun Supernova](https://www.stnewhorizons.org/ai/events/STH_admonition.116.md) (`STH_admonition.116`)
- depth 9: [`STH_admonition.119`](https://www.stnewhorizons.org/ai/events/STH_admonition.119.md)
- depth 10: [Fleet ready for inspection](https://www.stnewhorizons.org/ai/events/STH_admonition.120.md) (`STH_admonition.120`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
