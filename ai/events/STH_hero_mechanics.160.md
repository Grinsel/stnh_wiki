# Meeting with Orta

- **Type:** Event
- **ID:** `STH_hero_mechanics.160`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.160](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Meeting with Orta (text key `STH_hero_mechanics.160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ensign_ro` ([image](https://www.stnewhorizons.org/pictures/ensign_ro.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

The away team is directed to a hidden facility in the hills overlooking the Bajoran camp and introduced to an individual known only as 'Orta', who appears to head up the remains of a cell. By the looks of his scarred appearance, it would seem he has been battling the Cardassians for most of his life.

Orta explains that his cell is in no longer in a fit state to continue their operation against the Cardassians and that they have knowledge that heavily implies that the attack against the Cardassians was a setup, by a small corner of the Obsidian Order, intending to turn the Federation against the Bajorans and allow the Cardassians to blame them and retaliate and wipe out those who resisted during the Occupation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (2)

1. Turn Orta over to the Cardassians.
2. Relay the findings to Cardassia.

## Option 1 of 2: Turn Orta over to the Cardassians.

Button text key: `STH_hero_mechanics.160.b`

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_hero_mechanics.164](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) after 2 days
  - End Truce: Root

### Triggers events

- [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)

## Option 2 of 2: Relay the findings to Cardassia.

Button text key: `STH_hero_mechanics.160.a`

### Effects

- **For every country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_hero_mechanics.161](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) after 2 days

### Triggers events

- [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)

## Triggered By (1)

Events that fire this event:

- [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`) - via option 3 "Reach out to 'Orta'."

## Triggers (2)

Events this event fires:

- [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`) - from option 2
- [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`) <- **this event**
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`)
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
