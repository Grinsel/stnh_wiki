# The Impossible Box

- **Type:** Event
- **ID:** `STH_synthetics.31`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.31](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Impossible Box (text key `STH_synthetics.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The Romulan's have approved our request under the terms of the Borg Reclamation Project, we are to travel directly to the Artifact and any deviation from this route will be met with force and treated as an act of hostility towards the Star Empire.

We must hurry, our attempts to contact Doctor Soji Asha on the Cube have been unsuccessful and our scientific lead attached to the project has reported that she has not reported for duty in the last few days, which us very rare for her.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"romulan_star_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - **Set Closed Borders:**
    - Who: Event Target:Synthetic Revolution Country
    - Status: **no**
    - +360 Forced

## Options (1)

1. Set a course for the Borg Artifact.

## Option 1 of 1: Set a course for the Borg Artifact.

Button text key: `STH_synthetics.31.a`

### Effects

- **Enable special project:**
  - Name: Head to the Borg Artifact
  - Location: Event Target:The Borg Artifact 2
  - Owner: Root

## Triggered By (2)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`) - via option 2 "Offer Latinum.", option 3 "Offer Energy.", option 4 "Offer Dilithium.", option 5 "Let us in or we shall make you regret it."
- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`) - via option 1 "Accept the offer.", option 2 "Reluctantly accept."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`)
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
