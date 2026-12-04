# The Tomed Incident

- **Type:** Event
- **ID:** `STH_tomed.55`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.55](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Tomed Incident (text key `STH_tomed.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Our fleets have successfully repelled the attack, defending our colonists and preventing a potentially devastating loss of lives.

It is clear from the wreckage that the attackers were from the Romulan Star Empire and that this is a clear act of open hostility towards us.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Global flag *"tomed_attack_ongoing"* is set
- **Not:** Global flag *"tomed_attack_complete"* is set
- **None of the following:**
  - **For any country where:**
    - Country flag *"romulan_tomed_country"* is set
    - **For any owned fleet where:**
      - Fleet flag *"tomed_incident_planet2_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"tomed_attack_complete"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_tomed_country"* is set
  - Destroy country: yes
- Trigger event [STH_tomed.20](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_star_empire"* is set
  - Trigger event [STH_tomed.19](https://www.stnewhorizons.org/ai/events/STH_tomed.19.md) after 2 days

## Options (1)

1. We must decide our next move.

## Option 1 of 1: We must decide our next move.

Button text key: `STH_tomed.18.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.19.md) (`STH_tomed.19`) - from the event's own effects (not a specific option)
- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.16.md) (`STH_tomed.16`)
- depth 8: [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)
- depth 9: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.55.md) (`STH_tomed.55`) <- **this event**

## Flags set by this event

`tomed_attack_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
