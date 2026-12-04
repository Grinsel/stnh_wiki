# STH_klingon_mechanics.2001

- **Type:** Event
- **ID:** `STH_klingon_mechanics.2001`
- **Listed in:** [Events > STH_klingon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.2001](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_mechanics&selectedEvent=STH_klingon_mechanics.2001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_mechanics` (faction: klingon, category: misc, 58 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - **Not:** Country flag *"honour_change_cooldown"* is set
    - **Any Agreement:**
      - Agreement Preset: Great House
    - **Any one of:**
      - Is Disloyal To: Event Target:Klingon Empire
      - Has Loyalty: at most -1
  - Remember this as target *"DisloyalfactionTemp"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_klingon_mechanics.158](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.158.md) after 2 days (random delay up to 1 days)
- **For every country:**
  - **Where:**
    - Is Great House Country: **yes**
    - **Not:** Country flag *"honour_change_cooldown"* is set
    - **Any one of:**
      - Is Loyal To: Event Target:Klingon Empire
      - Has Loyalty: at least 0
  - Remember this as target *"LoyalfactionTemp"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - Trigger event [STH_klingon_mechanics.159](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.159.md) after 2 days (random delay up to 1 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Withdraws Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.158.md) (`STH_klingon_mechanics.158`) - from the event's own effects (not a specific option)
- [\[From.GetName\] Returns Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.159.md) (`STH_klingon_mechanics.159`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_mechanics.2001`](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.2001.md) <- **this event**
- depth 1: [\[From.GetName\] Withdraws Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.158.md) (`STH_klingon_mechanics.158`)
- depth 1: [\[From.GetName\] Returns Support](https://www.stnewhorizons.org/ai/events/STH_klingon_mechanics.159.md) (`STH_klingon_mechanics.159`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
