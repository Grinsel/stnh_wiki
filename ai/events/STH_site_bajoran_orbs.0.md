# STH_site_bajoran_orbs.0

- **Type:** Event
- **ID:** `STH_site_bajoran_orbs.0`
- **Listed in:** [Events > STH_site_iconia_probe](https://www.stnewhorizons.org/ai/events/groups/sth-site-iconia-probe.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.0](https://www.stnewhorizons.org/events.html?namespace=STH_site_iconia_probe&selectedEvent=STH_site_bajoran_orbs.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_site_iconia_probe` (faction: generic, category: misc, 52 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Source file:** `STH_generic_dig_sites.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 180
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 70
- **Any one of:**
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is not the capital
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 50`
      - Is Hot: **yes**
  - Create Archaeological Site: Mysterious Orb
  - **The planet:**
    - Set Carrier Flag: Mysterious Orb
- Trigger event [STH_site_bajoran_orbs.1](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.1.md) after 5 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [Mysterious Visions](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.1.md) (`STH_site_bajoran_orbs.1`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_site_bajoran_orbs.0`](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.0.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_site_bajoran_orbs.0`](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.0.md) <- **this event**
- depth 1: [Mysterious Visions](https://www.stnewhorizons.org/ai/events/STH_site_bajoran_orbs.1.md) (`STH_site_bajoran_orbs.1`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
