# Klingon House Markings

- **Type:** Event
- **ID:** `STH_federation_flavour.4`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.4](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Klingon House Markings (text key `STH_federation_flavour.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Our diplomats engaged in bringing the Klingon Empire into the \[Root.GetName\] has encountered a recurring issue that is circling with little progress.

The Klingon warriors are very proud of their Great House system and demonstrate their allegiances on their uniforms, this runs counter to our uniform policy, however the issue has reached the point it now requires direct management.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Country flag *"klingon_empire"* is set
  - Country flag *"federationAccessionState"* is set
  - **FromFrom:**
    - Has Ufp Membership Situation Stage 3: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Remember this as target *"klingon_empire"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"klingonLeader"*

## Options (2)

1. Agree to discuss with the Chancellor.
2. The answer is no.

## Option 1 of 2: Agree to discuss with the Chancellor.

Button text key: `STH_federation_flavour.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_flavour.5](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) after 30 days (random delay up to 6 days)

### Triggers events

- [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`)

## Option 2 of 2: The answer is no.

Button text key: `STH_federation_flavour.4.b`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -500 Add Situation Progress
- Tiny Fixed Unity Reward: **yes**

## Triggers (1)

Events this event fires:

- [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.4.md) (`STH_federation_flavour.4`) <- **this event**
- depth 1: [Meeting with the Chancellor](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.5.md) (`STH_federation_flavour.5`)
- depth 2: [The Klingons back out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.6.md) (`STH_federation_flavour.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
