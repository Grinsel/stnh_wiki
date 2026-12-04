# \[bajoran_republic.GetName\] Accession Process

- **Type:** Event
- **ID:** `STH_federation_flavour.1`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** \[bajoran_republic.GetName\] Accession Process (text key `STH_federation_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

The unique position the \[bajoran_republic.GetSpeciesName\] Faith enjoys among the \[bajoran_republic.GetSpeciesNamePlural\] has at times posed a problem to the diplomats and civil servants engaged in \[bajoran_republic.Capital.GetName\]'s accession process.

While most issues that have emerged are quickly resolved, one seemingly minor point has escalated to the point that the leader of the \[bajoran_republic.GetSpeciesName\] Faith, Kai \[bajoranKai.GetName\], has requested an audience with \[Root.GetRulerTitle\] \[Root.GetRulerName\] to resolve the issue.

The issue concerns the Starfleet dress code and its amendment to allow \[bajoran_republic.GetSpeciesNamePlural\] officers to wear the family earrings, which form one of the more visible components of their religion.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Country flag *"bajoran_republic"* is set
  - Country flag *"federationAccessionState"* is set
  - **FromFrom:**
    - Has Ufp Membership Situation Stage 3: **yes**
- **For any country where:**
  - Country flag *"bajoranReligionCountry"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - Remember this as target *"bajoran_republic"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoranReligionCountry"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"bajoranKai"* is set
    - Remember this as target *"bajoranKai"*

## Options (2)

1. Schedule a meeting with the Kai.
2. The dress code is there for a reason.

## Option 1 of 2: Schedule a meeting with the Kai.

Button text key: `STH_federation_flavour.1.a`

**Tooltip:** *Meeting with Kai \[bajoranKai.GetName\] scheduled within 24 to 36 days.* (key `STH_federation_flavour.1.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_flavour.2](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) after 30 days (random delay up to 6 days)

### Triggers events

- [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`)

## Option 2 of 2: The dress code is there for a reason.

Button text key: `STH_federation_flavour.1.b`

**Tooltip:** *\[bajoran_republic.GetName\]'s Federation accession process set back 15%.* (key `STH_federation_flavour.1.b.tooltip`)

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - -150 Add Situation Progress
- Tiny Fixed Unity Reward: **yes**

## Triggers (1)

Events this event fires:

- [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[bajoran_republic.GetName\] Accession Process](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.1.md) (`STH_federation_flavour.1`) <- **this event**
- depth 1: [Incoming Transmission From Kai \[bajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.2.md) (`STH_federation_flavour.2`)
- depth 2: [Bajor Backs out of Federation Membership](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.3.md) (`STH_federation_flavour.3`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
