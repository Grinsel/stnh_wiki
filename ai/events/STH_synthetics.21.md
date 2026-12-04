# \[admonition_scientist_exile_2.GetName\] dies

- **Type:** Event
- **ID:** `STH_synthetics.21`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.21](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** \[admonition_scientist_exile_2.GetName\] dies (text key `STH_synthetics.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The mission was a failure! The slavers were suspicious of the our tactics from the start and the situation quickly escalated into a firefight.

In the ensuing battle \[admonition_scientist_exile_2.GetName\] was hit by a stray energy beam, fatally wounding them. The crew were able to escape with the scientists body, but not with the scientists life.

During their exile it appears that the scientist had run up huge debts in a bid to continue the research they had been doing prior to their flight from our service, hopefully we can still obtain the information from their belongings.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"synthetic_revolution_started"* is set
  - Assign leader: Target "admonition scientist exile 2"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"admonition_scientist_exile_2"* is set
  - **Kill leader:**
    - Show Notification: **yes**

## Options (1)

1. Good Luck.

## Option 1 of 1: Good Luck.

Button text key: `STH_synthetics.20.a`

### Effects

- Large Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_synthetics.22](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) after 3 days (random delay up to 1 days)

### Triggers events

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`)

## Triggers (1)

Events this event fires:

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`)
- depth 1: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`)
- depth 2: [\[admonition_scientist_exile_2.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.21.md) (`STH_synthetics.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
