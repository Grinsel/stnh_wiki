# The Vengeance turns its weapons on us

- **Type:** Event
- **ID:** `STH_federation_story.908`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.908](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.908)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Vengeance turns its weapons on us (text key `STH_federation_story.908.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_vengeance` ([image](https://www.stnewhorizons.org/pictures/vengeance.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

With that final message, Khan terminates the communications and powers up the weapons on his vessel, which bears the designation USS Vengeance. Adrift but largely intact a ship carrying the registry NCC-1701 hangs slightly in space, both vessels carry the distinct presence of a rare decalithium isotope which seems to confirm Khan's version of events and that these ships are indeed from another timeline or parallel universe.

However the dangerous Khan must be handled first.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Wok Planet
  - Remember this as target *"federation_augment_invasion"*
- Set country flag *"federation_vengeance_war"*
- Create Vengeance Fleet 3: **yes**
- **The newly created fleet:**
  - Set fleet flag *"vengeance_fleet_khan"*
  - Set Location: Event Target:Federation Augment Invasion
  - Transfer ownership to: Target "AugmentsCountryKhan"
  - Transfer control to: Target "AugmentsCountryKhan"
  - Assign leader: Target "khan noonien singh alt"

## Options (1)

1. Battle Stations.

## Option 1 of 1: Battle Stations.

Button text key: `STH_federation_story.908.a`

## Triggered By (1)

Events that fire this event:

- [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`) - via option 2 "We cannot allow you to destroy this ship."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Communication](https://www.stnewhorizons.org/ai/events/STH_federation_story.907.md) (`STH_federation_story.907`)
- depth 1: [The Vengeance turns its weapons on us](https://www.stnewhorizons.org/ai/events/STH_federation_story.908.md) (`STH_federation_story.908`) <- **this event**
- depth 1: [Send a crew to the Enterprise](https://www.stnewhorizons.org/ai/events/STH_federation_story.909.md) (`STH_federation_story.909`)

## Flags set by this event

`federation_vengeance_war`, `vengeance_fleet_khan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
