# Salvation for the Romulan Star

- **Type:** Event
- **ID:** `STH_admonition.134`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.134](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.134)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** Salvation for the Romulan Star (text key `STH_admonition.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulan_sun` ([image](https://www.stnewhorizons.org/pictures/romulan_sun.webp))
- **Source file:** `STH_admonition_events.txt`

## Description

Praise the Romulan gods!

The scientists trawling through the Borg Artifact have managed to find the promised technology that could save the Star. A species only referred to as Species 5010, the Kessok, appear to have had a technology which can influence the solar stability of a star. The plans appear to be largely intact and with a few adjustments could be used to save Eisn. In order to save the sun we must detonate a trilithium device combined with the Kessok solar-former device at the outer edge of the sun's corona.

## Options (2)

1. It will be done.
2. Begin the Operation.

## Option 1 of 2: It will be done.

Button text key: `STH_admonition.134.a`

### Shows if

The option is only shown if:

- **The owner:**
  - Is player-controlled

### Effects

- Set global flag *"romulan_star_nova_resolved"*
- Set Situation Locked: **yes**
- **Enable special project:**
  - Name: Detonate the Solar Force Device in the Sun
  - Location: Event Target:Romulan Star
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Remove modifier **"Pending Apocalypse"**
  - Apply modifier **"Saved from an Apocalypse"** for 720 days

### Flags set

`romulan_star_nova_resolved`

## Option 2 of 2: Begin the Operation.

Button text key: `STH_admonition.134.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Is AI-controlled

### Effects

- Set global flag *"romulan_star_nova_resolved"*
- Set Situation Locked: **yes**
- **The owner:**
  - Trigger event [STH_admonition.135](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) after 20 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Remove modifier **"Pending Apocalypse"**
    - Apply modifier **"Saved from an Apocalypse"** for 720 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`)

### Flags set

`romulan_star_nova_resolved`

## Triggers (1)

Events this event fires:

- [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Salvation for the Romulan Star](https://www.stnewhorizons.org/ai/events/STH_admonition.134.md) (`STH_admonition.134`) <- **this event**
- depth 1: [Romulan Star saved](https://www.stnewhorizons.org/ai/events/STH_admonition.135.md) (`STH_admonition.135`)
- depth 2: [Romulan Star Saved](https://www.stnewhorizons.org/ai/events/STH_admonition.141.md) (`STH_admonition.141`)

## Flags set by this event

`romulan_star_nova_resolved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
