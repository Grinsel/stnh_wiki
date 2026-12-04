# STH_lembatta.130

- **Type:** Event
- **ID:** `STH_lembatta.130`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.130](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.130)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_lembatta_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"lembatta_site_sable_moon_complete"* is set
  - **Not:** Country flag *"lembatta_site_veil_relay_unlocked"* is set
  - **Not:** Country flag *"lembatta_site_veil_relay_complete"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Veil Relay
    - Remember this as target *"lembatta_site_target"*
    - **Enable special project:**
      - Name: Investigate the Veil Relay
      - Location: This
      - Owner: Root
    - **Enable special project:**
      - Name: Investigate the Veil Relay
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_site_veil_relay_unlocked"*

## Triggered By (2)

Events that fire this event:

- [A Mask Beneath the Radiation](https://www.stnewhorizons.org/ai/events/STH_lembatta.40.md) (`STH_lembatta.40`) - via its own effects (not a specific option)
- [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`)
- depth 1: [`STH_lembatta.130`](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md) <- **this event**
- depth 2: [A Mask Beneath the Radiation](https://www.stnewhorizons.org/ai/events/STH_lembatta.40.md) (`STH_lembatta.40`)

## Flags set by this event

`lembatta_site_veil_relay_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
