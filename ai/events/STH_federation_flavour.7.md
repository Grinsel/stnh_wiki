# Klingon House Markings

- **Type:** Event
- **ID:** `STH_federation_flavour.7`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.7](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Klingon House Markings (text key `STH_federation_flavour.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ferengiCommerceAuthority` ([image](https://www.stnewhorizons.org/pictures/ferengiCommerceAuthority.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Our diplomats engaged in bringing the Klingon Empire into the \[Root.GetName\] has encountered a recurring issue that is circling with little progress.

The Klingon warriors are very proud of their Great House system and demonstrate their allegiances on their uniforms, this runs counter to our uniform policy, however the issue has reached the point it now requires direct management.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Country flag *"ferengi_alliance"* is set
  - Country flag *"federationAccessionState"* is set
  - **FromFrom:**
    - Has Ufp Membership Situation Stage 3: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - Remember this as target *"ferengi_alliance"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"ferengi_alliance"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"ferengiLeader"*

## Options (2)

1. Agree to meet with the Nagus.
2. There will be no negotiations.

## Option 1 of 2: Agree to meet with the Nagus.

Button text key: `STH_federation_flavour.7.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_flavour.8](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) after 30 days (random delay up to 6 days)

### Triggers events

- [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`)

## Option 2 of 2: There will be no negotiations.

Button text key: `STH_federation_flavour.7.b`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -100 Add Situation Progress
- Small Fixed Unity Reward: **yes**

## Triggers (1)

Events this event fires:

- [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`) <- **this event**
- depth 1: [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`)
- depth 2: [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
