# The Admonition

- **Type:** Event
- **ID:** `STH_admonition.2`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.2](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** The Admonition (text key `STH_admonition.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `root`
- **Picture:** `generic_science_room` ([image](https://www.stnewhorizons.org/pictures/generic_science_room.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have been contacted on a untraceable channel by the mysterious Conclave of Eight, a clandestine organisation within the Tal Shiar. They operate outside of all jurisdiction and with a singular purpose - to stop the Seb-Cheneb, the destroyer, from bringing about the 'Day of Annihilation'. The group call themselves the Zhat Vash and they have invited us to send one of our scientists to the coordinates provided to discover why their purpose will not only save the Romulan Star Empire, but the whole Galaxy.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Set country flag *"admonitionInviteReceived"*
  - Remember this globally as target *"romulan_zhat_vash"*

## Options (2)

1. We must investigate at once.
2. We have no time for fairy tales.

## Option 1 of 2: We must investigate at once.

Button text key: `STH_admonition.2.a`

### Effects

- Trigger event [STH_admonition.3](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) after 7 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)

## Option 2 of 2: We have no time for fairy tales.

Button text key: `STH_admonition.2.b`

## Triggered By (1)

Events that fire this event:

- [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`) - from option 1

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md)
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`) <- **this event**

## Flags set by this event

`admonitionInviteReceived`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
