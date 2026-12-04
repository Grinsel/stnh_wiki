# The Great Houses

- **Type:** Event
- **ID:** `STH_federation_flavour.117`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.117](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.117)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** The Great Houses (text key `STH_federation_flavour.117.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Qapla' Federation allies! As we unite our forces to create a new power in the quadrant, we must first agree on how we tackle our Great Houses, many warriors operate the Great House fleets who would be eager and deserve the chance to join the ranks of Starfleet.

Agreeing to this will transfer all Great House military fleets to \[Root.GetName\] control within the next year.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **From:**
  - Country flag *"klingon_empire"* is set
- **FromFrom:**
  - Situation Progress: more than 1900
  - **Not:** Has Situation Flag: Federation Integration Kdf Great Houses

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **From:**
  - **Pick a random owned leader:**
    - **Where:**
      - Is Stnh Commander: **yes**
    - Remember this as target *"accessionStateLeader"*

## Options (2)

1. Agree to the transfer.
2. Reject the transfer.

## Option 1 of 2: Agree to the transfer.

Button text key: `STH_federation_flavour.117.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 70

### Effects

- **FromFrom:**
  - Set Situation Flag: Federation Integration Kdf Great Houses
- Gain Unity -70
- Trigger event [STH_federation_flavour.118](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.118.md) after 360 days (random delay up to 100 days)
- **From:**
  - Set country flag *"federation_integration_kdf_great_houses_integrate"*

### Triggers events

- [The Great House Fleets](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.118.md) (`STH_federation_flavour.118`)

### Flags set

`federation_integration_kdf_great_houses_integrate`

## Option 2 of 2: Reject the transfer.

Button text key: `STH_federation_flavour.117.b`

### Effects

- **FromFrom:**
  - -50 Add Situation Progress
  - Set Situation Flag: Federation Integration Kdf Great Houses
- **From:**
  - Set country flag *"federation_integration_kdf_great_houses_pirate"*

### Flags set

`federation_integration_kdf_great_houses_pirate`

## Triggers (1)

Events this event fires:

- [The Great House Fleets](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.118.md) (`STH_federation_flavour.118`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Great Houses](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.117.md) (`STH_federation_flavour.117`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Houses](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.117.md) (`STH_federation_flavour.117`) <- **this event**
- depth 1: [The Great House Fleets](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.118.md) (`STH_federation_flavour.118`)

## Flags set by this event

`federation_integration_kdf_great_houses_integrate`, `federation_integration_kdf_great_houses_pirate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
