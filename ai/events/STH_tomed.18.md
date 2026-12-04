# The Tomed Incident

- **Type:** Event
- **ID:** `STH_tomed.18`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.18](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Tomed Incident (text key `STH_tomed.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description

Our fleets have successfully repelled the attack, defending our colonists and preventing a potentially devastating loss of lives.

It is clear from the wreckage that the attackers were from the Romulan Star Empire and that this is a clear act of open hostility towards us.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"tomed_attack_complete"* is set
- Global flag *"tomed_attack_ongoing"* is set
- **FROM:**
  - Country flag *"romulan_tomed_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"romulan_tomed_country"* is set
  - Destroy country: yes

## Options (1)

1. We must decide our next move.

## Option 1 of 1: We must decide our next move.

Button text key: `STH_tomed.18.a`

### Effects

- Set global flag *"tomed_attack_complete"*
- Trigger event [STH_tomed.20](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) after 7 days (random delay up to 2 days)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Trigger event [STH_tomed.19](https://www.stnewhorizons.org/ai/events/STH_tomed.19.md) after 2 days

### Triggers events

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.19.md) (`STH_tomed.19`)
- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md)

### Flags set

`tomed_attack_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (2)

Events this event fires:

- [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.19.md) (`STH_tomed.19`) - from option 1
- [`STH_tomed.20`](https://www.stnewhorizons.org/ai/events/STH_tomed.20.md) - from option 1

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
- depth 9: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.18.md) (`STH_tomed.18`) <- **this event**

## Flags set by this event

`tomed_attack_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
