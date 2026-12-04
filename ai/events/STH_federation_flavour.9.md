# Urgent Message from \[objecting_country.GetName\] Ambassador

- **Type:** Event
- **ID:** `STH_federation_flavour.9`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.9](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Urgent Message from \[objecting_country.GetName\] Ambassador (text key `STH_federation_flavour.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Hello \[Root.GetRulerTitle\], we are aware of the concessions that the Federation is being forced to make to appease the Ferengi, but we ask why.

Why compromise our values for the sake of these latinum seeking cretins? We lower our high standards to allow the Ferengi into our community at the cost of our morals. The line must be drawn, here and no further!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10`
      - **Opinion Level:**
        - Who: Event Target:Ferengi Alliance
        - Level: fewer than neutral
  - Remember this as target *"objecting_country"*
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Leader Class: Envoy
    - Remember this as target *"objecting_country_leader"*

## Options (2)

1. Arrange a conference to discuss.
2. Arrange a conference to discuss.

## Option 1 of 2: Arrange a conference to discuss.

Button text key: `STH_federation_flavour.9.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Objecting Country.Capital Scope

## Option 2 of 2: Arrange a conference to discuss.

Button text key: `STH_federation_flavour.9.a`

### Effects

- **Target "objecting country":**
  - Apply opinion modifier *"opinion_insult"* towards ROOT
  - Apply opinion modifier *"opinion_insult"* towards Target "ferengi alliance"

## Triggered By (1)

Events that fire this event:

- [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`) - via option 1 "This is acceptable.", option 2 "Our deal is final Ferengi."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Klingon House Markings](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.7.md) (`STH_federation_flavour.7`)
- depth 1: [Message from the Nagus](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.8.md) (`STH_federation_flavour.8`)
- depth 2: [Urgent Message from \[objecting_country.GetName\] Ambassador](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.9.md) (`STH_federation_flavour.9`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
