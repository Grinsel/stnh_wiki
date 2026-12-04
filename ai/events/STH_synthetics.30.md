# The Impossible Box

- **Type:** Event
- **ID:** `STH_synthetics.30`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.30](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The Impossible Box (text key `STH_synthetics.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_borgArtifact` ([image](https://www.stnewhorizons.org/pictures/borgArtifact.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

We are being contacted by envoys from \[romulan_nova_rescue_country.GetName\] seeking permission to visit the Borg Artifact within the Terix system. Galactic law states that we can not forbid entry to scientists wishing to visit the Borg Reclamation Project. However we do not need to be happy about it. Their diplomatic teams have offered a small token to sweeten the deal.

Our contacts within the Tal Shiar are insistent that we keep close tabs on our guests.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (2)

1. Accept the offer.
2. Reluctantly accept.

## Option 1 of 2: Accept the offer.

Button text key: `STH_synthetics.30.a`

### Effects

- **Target "synthetic revolution country":**
  - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
- End Rivalry: Event Target:Synthetic Revolution Country
- **Set Closed Borders:**
  - Who: Event Target:Synthetic Revolution Country
  - Status: **no**
  - +360 Forced

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Option 2 of 2: Reluctantly accept.

Button text key: `STH_synthetics.30.b`

### Effects

- Gain Influence +50, Unity +10
- **Target "synthetic revolution country":**
  - Trigger event [STH_synthetics.31](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) after 2 days
- End Rivalry: Event Target:Synthetic Revolution Country
- **Set Closed Borders:**
  - Who: Event Target:Synthetic Revolution Country
  - Status: **no**
  - +360 Forced

### Triggers events

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`) - via option 2 "Offer Latinum.", option 3 "Offer Energy.", option 4 "Offer Dilithium.", option 5 "Let us in or we shall make you regret it."

## Triggers (1)

Events this event fires:

- [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`) - from option 1, option 2

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`)
- depth 1: [`STH_synthetics.26`](https://www.stnewhorizons.org/ai/events/STH_synthetics.26.md)
- depth 2: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.28.md) (`STH_synthetics.28`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/STH_synthetics.29.md) (`STH_synthetics.29`)
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.30.md) (`STH_synthetics.30`) <- **this event**
- depth 4: [The Impossible Box](https://www.stnewhorizons.org/ai/events/STH_synthetics.31.md) (`STH_synthetics.31`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
