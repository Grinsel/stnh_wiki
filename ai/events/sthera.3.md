# A Bold New Era

- **Type:** Event
- **ID:** `sthera.3`
- **Listed in:** [Events > sthera](https://www.stnewhorizons.org/ai/events/groups/sthera.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.3](https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sthera` (faction: generic, category: misc, 13 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `sthera.3.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `root.capital_scope`
- **Picture:** `sth_GFX_evt_starfleetTNGEra` ([image](https://www.stnewhorizons.org/pictures/starfleetTNGEra.webp))
- **Source file:** `STH_era.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"starfleet_tmp"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"starfleet_tmp"*
- Set country flag *"starfleet_tng"*
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Create a new species:**
    - Name: Vulcan
    - Class: TREKHEROES
    - Portrait: Satelk
    - Traits:
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created Species
    - Gender: Female
    - Name: Satelk
    - +2 Skill
    - **Traits:**
- **If the following is true:**
  - **Not:** Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - **Create a new species:**
    - Name: Human
    - Class: TREKHEROES
    - Portrait: Jon Archer
    - Traits:
  - **Create a new leader:**
    - Class: Commander
    - Species: Last Created Species
    - Gender: Male
    - Name:
    - +1 Skill
    - **Traits:**
- **The newly created leader:**
  - Remember this as target *"buranCaptain"*

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.1.md) (`sthera.1`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.13.md) (`sthera.13`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.14.md) (`sthera.14`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.15.md) (`sthera.15`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.17.md) (`sthera.17`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.18.md) (`sthera.18`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.19.md) (`sthera.19`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.2.md) (`sthera.2`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.3.md) (`sthera.3`) <- **this event**

## Flags set by this event

`starfleet_tng`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
