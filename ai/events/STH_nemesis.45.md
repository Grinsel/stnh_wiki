# Ship Fails to escape

- **Type:** Event
- **ID:** `STH_nemesis.45`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.45](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Ship Fails to escape (text key `STH_nemesis.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Failing to reach the rendezvous point in time to mount a significant defense from the Scimitar left \[nemesis_ship.GetName\] vulnerable to the powerful Thalaron weapons harboured onboard Shinzon's vessel. With the ship destroyed Shinzon and his Reman forces are free attack the surrounding systems and create havoc.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"nemesis_ship"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - **The fleet:**
    - Destroy Fleet: THIS

## Options (1)

1. Terrible news.

## Option 1 of 1: Terrible news.

Button text key: `STH_nemesis.45.a`

### Effects

- **The owner:**
  - Medium Fixed Unity Cost: **yes**
  - Trigger event [STH_nemesis.46](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) after 5 days
- **For every country:**
  - **Where:**
    - Has communications with Target "romulan star empire"
    - **Not:** Is the same as The root scope
    - **Not:** Country flag *"sth_nemesis_target_country"* is set
  - Trigger event [STH_nemesis.46](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) after 2 days

### Triggers events

- [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`)

## Triggers (1)

Events this event fires:

- [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Ship Fails to escape](https://www.stnewhorizons.org/ai/events/STH_nemesis.45.md) (`STH_nemesis.45`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ship Fails to escape](https://www.stnewhorizons.org/ai/events/STH_nemesis.45.md) (`STH_nemesis.45`) <- **this event**
- depth 1: [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
