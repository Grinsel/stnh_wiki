# STH_mirror_invasion.999

- **Type:** Event
- **ID:** `STH_mirror_invasion.999`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.999](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_mirror_invasion_events.txt`

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- Are Crisis Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 95
- Set variable *"first_contact_era_crisis"* = \[object Object\]
- **None of these:**
  - Global flag *"mirror_universe_crisis"* is set
- Is at peace
- Is United Or UFP Earth: OR Country flag *"klingon_empire"* is set OR Country flag *"tholian_assembly"* is set OR Is Cardassia Story Empire:

Raw data (game script form) of the entry shown above as "[object Object]" (the wiki's readable view cannot display this value):

```text
check_variable = {
    which = first_contact_era_crisis
    value < 2
}
```

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - Is player-controlled
    - **Pick a random country:**
      - **Where:**
        - Is United Or UFP Earth: **yes**
      - Trigger event [STH_mirror_invasion.1000](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (random delay up to 35 days)
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - Is player-controlled
    - **Pick a random country:**
      - **Where:**
        - Country flag *"klingon_empire"* is set
      - Trigger event [STH_mirror_invasion.1001](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (random delay up to 35 days)
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - Is player-controlled
    - **Pick a random country:**
      - **Where:**
        - Is Cardassia Story Empire: **yes**
      - Trigger event [STH_mirror_invasion.1002](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (random delay up to 35 days)
  - **10:**
    - **Modifier:**
      - `factor = 10`
      - Is player-controlled
    - **Pick a random country:**
      - **Where:**
        - Country flag *"tholian_assembly"* is set
      - Trigger event [STH_mirror_invasion.1003](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1003.md) (random delay up to 35 days)
  - **5:**
    - **Modifier:**
      - `factor = 2`
      - Is player-controlled
    - **Pick a random country:**
      - **Where:**
        - Is Cardassia Story Empire: **no**
        - Is United Or UFP Earth: **no**
        - **None of these:**
          - Country flag *"tholian_assembly"* is set
          - Country flag *"klingon_empire"* is set
      - Trigger event [STH_mirror_invasion.0](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (random delay up to 35 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (5)

Events this event fires:

- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`) - from the event's own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`) - from the event's own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1001.md) (`STH_mirror_invasion.1001`) - from the event's own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1002.md) (`STH_mirror_invasion.1002`) - from the event's own effects (not a specific option)
- [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1003.md) (`STH_mirror_invasion.1003`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [`STH_mirror_invasion.999`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.999.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
