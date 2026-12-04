# Borg Cube found heavily damaged

- **Type:** Event
- **ID:** `STH_admonition.51`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.51](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Borg Cube found heavily damaged (text key `STH_admonition.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Closer scans of the Borg Cube reveal that the ship has suffered a full submatrix collapse, disconnecting the ship from the Collective. This catastrophic failure within the Cube has rendered the vessel completely disabled and the thousands of drones are in a deep hibernation. This presents an excellent opportunity to capture the ship and uncover the secrets of the collective. We should send a scientist at once, as well as a fleet to stand guard of our prize.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (2)

1. Send in a team.
2. Send in a team.

## Option 1 of 2: Send in a team.

Button text key: `STH_admonition.51.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Investigate the Borg Cube
  - Location: Event Target:Romulan Borg Artifact Debris Field

## Option 2 of 2: Send in a team.

Button text key: `STH_admonition.51.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_admonition.52](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) after 5 days

### Triggers events

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`)

## Triggered By (1)

Events that fire this event:

- [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`) - via option 1 "Prepare our defences."

## Triggers (1)

Events this event fires:

- [We now control the Borg Artifact](https://www.stnewhorizons.org/ai/events/STH_admonition.52.md) (`STH_admonition.52`) - from option 2

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube detected in the Terix System](https://www.stnewhorizons.org/ai/events/STH_admonition.50.md) (`STH_admonition.50`)
- depth 1: [Borg Cube found heavily damaged](https://www.stnewhorizons.org/ai/events/STH_admonition.51.md) (`STH_admonition.51`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
